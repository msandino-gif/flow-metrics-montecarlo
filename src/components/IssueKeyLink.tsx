import { jiraBrowseUrl } from '../lib/jiraUrl';

interface Props {
  issueKey: string;
  baseUrl: string;
  className?: string;
  title?: string;
}

export function IssueKeyLink({ issueKey, baseUrl, className, title }: Props) {
  if (!baseUrl.trim()) {
    return <span className={className}>{issueKey}</span>;
  }

  return (
    <a
      className={className ? `${className} issue-key-link` : 'issue-key-link'}
      href={jiraBrowseUrl(baseUrl, issueKey)}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      onClick={(e) => e.stopPropagation()}
    >
      {issueKey}
    </a>
  );
}
