import { readFileSync } from 'node:fs';
import { parse } from 'graphql';
import { getAccessToken } from '../auth/session';
import { execute } from '../client/executor';
import { CliError, usageError } from '../errors';
import type { CommandContext, CommandSpec, ParsedCommand } from './registry';

const WORKSPACE_PARTICIPANTS_QUERY = parse(`
  query WorkspaceParticipants($workspace: String!) {
    workspaceParticipants(workspace: $workspace)
  }
`);

const WORKSPACE_MEMBERSHIP_MUTATION = parse(`
  mutation WorkspaceMembership($input: JSON!) {
    workspaceMembership(input: $input)
  }
`);

export async function membershipRequest(context: CommandContext, body: Record<string, unknown>): Promise<unknown> {
  const token = await getAccessToken(context);
  const endpoint = new URL('/graphql', context.global.endpoint ?? context.config.endpoint).toString();
  try {
    if (body.operation === 'members' && typeof body.workspace === 'string') {
      const data = await execute<{ workspaceParticipants: unknown }, { workspace: string }>(
        WORKSPACE_PARTICIPANTS_QUERY,
        { workspace: body.workspace },
        { endpoint, token, fetchImpl: context.fetchImpl, sleep: context.sleep },
      );
      return data.workspaceParticipants;
    }
    const data = await execute<{ workspaceMembership: unknown }, { input: Record<string, unknown> }>(
      WORKSPACE_MEMBERSHIP_MUTATION,
      { input: body },
      { endpoint, token, fetchImpl: context.fetchImpl, sleep: context.sleep },
    );
    return data.workspaceMembership ?? { completed: true };
  } catch (error) {
    if (error instanceof CliError && error.code === 'UNAUTHENTICATED') throw error;
    throw new CliError(
      error instanceof CliError ? error.code : 'ERROR',
      'Membership request refused',
    );
  }
}
const workspace = (context: CommandContext, parsed: ParsedCommand): string => {
  const name = parsed.values.namespace ?? context.global.namespace ?? context.config.namespace;
  if (typeof name !== 'string' || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(name)) throw usageError('Specify the workspace with --namespace');
  return name;
};
const operation = (action: string, summary: string, target?: 'account' | 'email'): CommandSpec => ({
  noun: 'members', verb: action, summary,
  ...(target ? { positionals: [{ name: target, required: true }] } : {}),
  ...(['add','role','invite'].includes(action) ? { options: { role: { type: 'string' as const, default: 'viewer', description: 'viewer, developer, or admin' } } } : {}),
  run: (context, parsed) => membershipRequest(context, {
    operation: action === 'list' ? 'members' : action === 'add' ? 'role' : action,
    workspace: workspace(context, parsed),
    ...(target === 'account' ? { subject: parsed.positionals[0] } : {}),
    ...(target === 'email' ? { email: parsed.positionals[0] } : {}),
    ...(parsed.values.role ? { role: parsed.values.role } : {}),
  }),
});
export const membershipCommands: CommandSpec[] = [
  { noun: 'namespaces', verb: 'list', summary: 'Your current Keycloak workspace memberships.', run: context => membershipRequest(context, { operation: 'workspaces' }) },
  operation('list', 'List current workspace members.'),
  operation('add', 'Add a registered account by subject UUID using your workspace administrator rights.', 'account'),
  operation('role', 'Change a registered member role.', 'account'),
  operation('remove', 'Remove a member by subject UUID.', 'account'),
  operation('transfer', 'Promote an existing member to administrator and leave the workspace.', 'account'),
  operation('leave', 'Leave this workspace; the last administrator must transfer first.'),
  operation('invite', 'Create a recipient-bound invitation code, valid for 24 hours.', 'email'),
  { noun: 'members', verb: 'accept', summary: 'Accept an invitation code from a file without putting it in command arguments.',
    options: { file: { type: 'string', required: true, description: 'File containing the invitation code' } },
    run: (context, parsed) => membershipRequest(context, { operation: 'redeem', token: readFileSync(String(parsed.values.file), 'utf8').trim() }),
  },
];
