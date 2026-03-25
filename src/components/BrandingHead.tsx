'use client'

import { useEffect } from 'react'
import { useBranding } from '@/contexts/BrandingContext'

export function BrandingHead() {
  const { branding } = useBranding()

  useEffect(() => {
    if (branding) {
      // Update document title with branding
      const currentTitle = document.title
      
      // If title has the pipe separator, replace the right side with new branding
      if (currentTitle.includes(' | ')) {
        const [pageTitle] = currentTitle.split(' | ')
        const newTitle = `${pageTitle} | ${branding.site_title}`
        document.title = newTitle
      } else if (branding.site_title) {
        // If no pipe separator, just use the branding title
        document.title = branding.site_title
      }

      // Update favicon
      if (branding.favicon_url) {
        const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement | null
        if (link) {
          link.href = branding.favicon_url
        }
      }

      // Update meta description
      let metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
      if (!metaDescription) {
        metaDescription = document.createElement('meta')
        metaDescription.name = 'description'
        document.head.appendChild(metaDescription)
      }
      if (branding.site_description) {
        metaDescription.content = branding.site_description
      }
    }
  }, [branding])

  return null
}
