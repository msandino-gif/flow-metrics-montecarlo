/** Strip secrets / long payloads from errors before sending to the client. */
export function sanitizeErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : 'Unknown error';
  return raw
    .replace(/Basic\s+[A-Za-z0-9+/=]+/gi, 'Basic [REDACTED]')
    .replace(/Bearer\s+\S+/gi, 'Bearer [REDACTED]')
    .replace(/api[_-]?token["']?\s*[:=]\s*["']?[^"'&\s]+/gi, 'apiToken=[REDACTED]')
    .slice(0, 400);
}
