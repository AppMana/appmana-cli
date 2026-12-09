import { membershipCommands, membershipRequest } from './membership';
import { DEFAULT_CONFIG } from '../config';

jest.mock('../auth/session', () => ({ getAccessToken: jest.fn(async () => 'caller-token') }));

const context = () =>
  ({
    config: DEFAULT_CONFIG,
    global: { namespace: 'shared' },
    store: {},
    env: {},
    sleep: async () => {},
    fetchImpl: jest.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ data: { workspaceMembership: [{ workspace: 'shared', role: 'viewer' }] } }),
    })),
  }) as any;

it('lists authoritative memberships through the caller-scoped GraphQL operation', async () => {
  const ctx = context();
  const command = membershipCommands.find(item => item.noun === 'namespaces' && item.verb === 'list')!;
  expect(await command.run(ctx, { values: {}, positionals: [] })).toEqual([{ workspace: 'shared', role: 'viewer' }]);
  expect(ctx.fetchImpl).toHaveBeenCalledWith(
    'https://appmana.com/graphql',
    expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({ authorization: 'Bearer caller-token', 'content-type': 'application/json' }),
    }),
  );
  expect(JSON.parse(ctx.fetchImpl.mock.calls[0][1].body)).toMatchObject({
    variables: { input: { operation: 'workspaces' } },
  });
});

it('queries workspaceParticipants for members list and uses workspaceMembership for invitations', async () => {
  const ctx = context();
  ctx.fetchImpl = jest.fn(async (_url: string, init: RequestInit) => {
    const body = JSON.parse(String(init.body));
    if (body.query.includes('query WorkspaceParticipants')) {
      return { ok: true, status: 200, json: async () => ({ data: { workspaceParticipants: [{ id: 'u1', role: 'admin' }] } }) };
    }
    return { ok: true, status: 200, json: async () => ({ data: { workspaceMembership: { token: 'inv-123' } } }) };
  });
  const listRes = await membershipCommands.find(item => item.noun === 'members' && item.verb === 'list')!.run(ctx, {
    positionals: [],
    values: {},
  });
  expect(listRes).toEqual([{ id: 'u1', role: 'admin' }]);

  await membershipCommands.find(item => item.verb === 'invite')!.run(ctx, {
    positionals: ['future@example.test'],
    values: { role: 'viewer' },
  });
  expect(JSON.parse(ctx.fetchImpl.mock.calls[1][1].body)).toMatchObject({
    variables: { input: { operation: 'invite', workspace: 'shared', email: 'future@example.test', role: 'viewer' } },
  });
});

it('does not expose upstream failures that could contain tokens', async () => {
  const ctx = context();
  ctx.fetchImpl.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({
      errors: [{ message: 'Workspace membership request refused', extensions: { code: 'FORBIDDEN', token: 'private' } }],
    }),
  });
  await expect(membershipRequest(ctx, { operation: 'leave' })).rejects.toThrow('Membership request refused');
});
