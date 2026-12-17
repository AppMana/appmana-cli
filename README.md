# AppMana CLI

`@appmana-public/cli` (`appmana`) drives the [AppMana](https://appmana.com)
platform from a terminal: accounts, workspaces, Git LFS, cloud Unity builds,
GPU streaming deployments and WebGL publications. It calls the same GraphQL API
the website uses, `https://appmana.com/graphql`, and its nouns and verbs are
generated from that schema.

## Install

Requires Node.js 22.16 or later.

```shell
npm install -g @appmana-public/cli
appmana --help
```

Or run it without installing:

```shell
yarn dlx @appmana-public/cli --help
npx @appmana-public/cli --help
```

## Usage

```shell
appmana account create --email you@example.com --first-name Ada --last-name Lovelace --password-file ./password
appmana login                 # OAuth device authorization; opens a verification URL
appmana whoami
appmana projects list
appmana projects build <project> --revision main --webgl
appmana projects webgl-builds <project>                                  # WebGL URLs and the builds they can play
appmana projects select-webgl <project> --link <link> --artifact <build>  # or --latest
appmana build-requests history
```

Commands take two forms:

```
appmana <noun> <verb> [target] [flags]
appmana <verb> <noun>[/<name>] [flags]      # kubectl style: get, describe, list, create, patch, replace, delete
```

Targets name an object as `name`, `namespace/name` or `cluster/namespace/name`.
Missing segments come from `-c/--cluster` and `-n/--namespace`, then the config
file, then the defaults (your personal namespace `user-<sub>`). Global flags:
`--endpoint`, `-c`, `-n`, `-o json|yaml|table`, `-q`, `--verbose`, `-h`.
`appmana schema list` and `appmana schema input <Type>` document the inputs
offline; `appmana operation run <Name> --variables '{...}'` runs any website
operation and `appmana graphql --file q.graphql` sends any document.

Configuration precedence: flags, then `APPMANA_*` environment variables
(`APPMANA_TOKEN`, `APPMANA_ENDPOINT`, `APPMANA_ISSUER`, `APPMANA_CLUSTER`,
`APPMANA_NAMESPACE`, `APPMANA_OUTPUT`, `APPMANA_VERBOSE=1`), then
`$APPMANA_CONFIG_DIR/config.yaml` (or `$XDG_CONFIG_HOME/appmana/config.yaml`,
`~/.config/appmana/config.yaml`, `%APPDATA%\appmana\config.yaml`), then the
built-in defaults.

The CLI holds one credential: your own access token from the public Keycloak
client `appmana-cli`, obtained with the device authorization grant and PKCE.
It is stored in `~/.config/appmana/credentials.json` (mode 0600) and refreshed
automatically. `APPMANA_TOKEN` overrides it for CI.

| Exit code | Meaning |
|-----------|---------|
| 0 | ok |
| 1 | GraphQL or unexpected error |
| 2 | usage error or `BAD_USER_INPUT` |
| 3 | `UNAUTHENTICATED` (log in) |
| 4 | `FORBIDDEN` |
| 6 | network or endpoint unavailable |

## Development

```shell
yarn install
yarn test
yarn build
yarn test:package      # build and inspect the packed payload without publishing
node bin/appmana.js --help
```

### Schema snapshot

The commands are generated from `schema/`, a snapshot of the website's GraphQL
schema reduced to the root fields the CLI calls (the `build.appmana.com`
resource fields and the fields the website's operation documents select), plus
those operation documents in `schema/operations/`. `yarn generate` regenerates
`graphql/crd/` and `src/__generated__/` from it, and
`scripts/generate-commands.test.ts` fails when they drift.

AppMana refreshes the snapshot from its website source, where this repository
is checked out at `appmana-cli/src`:

```shell
yarn refresh-snapshot [<monorepo root>]   # defaults to ../.. of this checkout
yarn generate
yarn test
```

`refresh-snapshot` reads the schema sources the website's `codegen.yml` lists,
the operation documents in `appmana-website/src/graphql/`, and the Unity
package defaults the website records in
`appmana-website/src/lib/build-to-stream/unity-package-releases.generated.ts`.

## Releases

Bump `version` in `package.json`, merge, then push the tag `v<version>`. The
`publish` workflow tests the CLI, packs it with yarn and publishes it to npm
with trusted publishing and provenance. Versions with a `-` publish under the
`next` dist-tag, others under `latest`.

## License

Apache-2.0
