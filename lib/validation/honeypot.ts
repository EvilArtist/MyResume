export function assertHoneypotEmpty(website?: string): void {
  if (website && website.trim().length > 0) {
    throw new Error('HONEYPOT');
  }
}
