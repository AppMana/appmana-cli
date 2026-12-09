import { usageError } from "../errors";

export type GitHubRepository = { owner: string; repository: string };

const githubRemote = /^(?:https:\/\/github\.com\/|ssh:\/\/git@github\.com(?::\d+)?\/|git@github\.com:)(.*)$/i;

export function parseGitHubRemote(url: string): GitHubRepository {
  const match = githubRemote.exec(url.trim());
  if (!match) throw usageError("Use a github.com Git remote without embedded credentials.");
  const [owner, repository, ...extra] = match[1].replace(/\/+$/, "").split("/");
  const name = repository?.replace(/\.git$/i, "");
  if (extra.length || !/^[a-z0-9-]+$/i.test(owner) || !name || name === "." || name === ".." || !/^[a-z0-9._-]+$/i.test(name)) {
    throw usageError("The GitHub remote must name an exact owner/repository.");
  }
  return { owner, repository: name };
}

export const repositoryUrl = ({ owner, repository }: GitHubRepository) => `https://github.com/${owner}/${repository}`;
