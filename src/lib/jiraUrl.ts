export function jiraBrowseUrl(baseUrl: string, issueKey: string): string {
  const root = baseUrl.replace(/\/+$/, '');
  return `${root}/browse/${issueKey}`;
}
