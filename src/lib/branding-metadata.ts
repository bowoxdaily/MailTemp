// Utility file for consistent page metadata using branding
// This provides a template for page titles that can be used with branding

const DEFAULT_SITE_TITLE = 'MailTemp - Admin Dashboard'
const DEFAULT_SITE_DESCRIPTION = 'Temporary Email Service Admin Panel'

/**
 * Format page title with site branding
 * @param pageName - The specific page name
 * @returns Formatted page title
 */
export function getPageTitle(pageName: string): string {
  return `${pageName} | ${DEFAULT_SITE_TITLE}`
}

/**
 * Get default site title
 */
export function getSiteTitle(): string {
  return DEFAULT_SITE_TITLE
}

/**
 * Get default site description
 */
export function getSiteDescription(): string {
  return DEFAULT_SITE_DESCRIPTION
}
