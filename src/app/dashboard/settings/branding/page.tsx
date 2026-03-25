'use client'

import { useEffect, useState } from 'react'
import { useBranding } from '@/contexts/BrandingContext'
import BreadcrumbComp from '../../layout/shared/breadcrumb/BreadcrumbComp'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import CardBox from '@/app/components/shared/CardBox'
import Image from 'next/image'

const BrandingSettings = () => {
  const { branding, loading, error, updateBranding, uploadLogo, uploadFavicon } = useBranding()
  const [companyName, setCompanyName] = useState('')
  const [siteTitle, setSiteTitle] = useState('')
  const [siteDescription, setSiteDescription] = useState('')
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [faviconFile, setFaviconFile] = useState<File | null>(null)
  const [faviconPreview, setFaviconPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    if (branding) {
      setCompanyName(branding.company_name)
      setSiteTitle(branding.site_title)
      setSiteDescription(branding.site_description)
      if (branding.logo_url) {
        setLogoPreview(branding.logo_url)
      }
      if (branding.favicon_url) {
        setFaviconPreview(branding.favicon_url)
      }
    }
  }, [branding])

  const BCrumb = [
    { to: '/dashboard', title: 'Home' },
    { title: 'Branding Settings' },
  ]

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }

      setLogoFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleFaviconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }

      // Validate file size (max 1MB)
      if (file.size > 1 * 1024 * 1024) {
        alert('Favicon size must be less than 1MB')
        return
      }

      setFaviconFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setFaviconPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSuccessMessage('')

    try {
      // Update text fields if changed
      const updates: Record<string, any> = {}
      if (companyName !== branding?.company_name) {
        updates.company_name = companyName
      }
      if (siteTitle !== branding?.site_title) {
        updates.site_title = siteTitle
      }
      if (siteDescription !== branding?.site_description) {
        updates.site_description = siteDescription
      }

      if (Object.keys(updates).length > 0) {
        await updateBranding(updates)
      }

      // Upload logo if selected
      if (logoFile) {
        await uploadLogo(logoFile)
        setLogoFile(null)
      }

      // Upload favicon if selected
      if (faviconFile) {
        await uploadFavicon(faviconFile)
        setFaviconFile(null)
      }

      setSuccessMessage('Branding settings updated successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (err) {
      console.error('Failed to update branding:', err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading branding settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <BreadcrumbComp title="Branding Settings" items={BCrumb} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-30 mt-30">
        {/* Main Settings Form */}
        <div className="lg:col-span-2">
          <CardBox>
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                Customize Your Branding
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Update your company name and logo
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}

            {successMessage && (
              <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Name */}
              <div>
                <Label htmlFor="company-name" className="font-medium">
                  Company Name
                </Label>
                <Input
                  id="company-name"
                  type="text"
                  placeholder="Enter your company name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-2"
                  required
                />
              </div>

              {/* Site Title */}
              <div>
                <Label htmlFor="site-title" className="font-medium">
                  Site Title (Browser Tab)
                </Label>
                <Input
                  id="site-title"
                  type="text"
                  placeholder="MailTemp - Admin Dashboard"
                  value={siteTitle}
                  onChange={(e) => setSiteTitle(e.target.value)}
                  className="mt-2"
                  required
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  This title appears in browser tabs and bookmarks
                </p>
              </div>

              {/* Site Description */}
              <div>
                <Label htmlFor="site-description" className="font-medium">
                  Site Description (SEO)
                </Label>
                <Input
                  id="site-description"
                  type="text"
                  placeholder="Temporary Email Service Admin Panel"
                  maxLength={160}
                  value={siteDescription}
                  onChange={(e) => setSiteDescription(e.target.value)}
                  className="mt-2"
                  required
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {siteDescription.length}/160 characters
                </p>
              </div>

              {/* Logo Upload */}
              <div>
                <Label htmlFor="logo-upload" className="font-medium">
                  Logo
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  PNG, SVG, JPG (Max 5MB)
                </p>
                <div className="mt-2 flex gap-4">
                  <div className="flex-1">
                    <Input
                      id="logo-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Favicon Upload */}
              <div>
                <Label htmlFor="favicon-upload" className="font-medium">
                  Favicon (Browser Icon)
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  PNG, ICO, JPG (Max 1MB) - 32x32 pixels recommended
                </p>
                <div className="mt-2 flex gap-4">
                  <div className="flex-1">
                    <Input
                      id="favicon-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFaviconChange}
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-primary hover:bg-primary/90"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </CardBox>
        </div>

        {/* Preview */}
        <div>
          <CardBox>
            <div className="mb-4">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                Preview
              </h4>
            </div>

            {/* Logo Preview */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 flex items-center justify-center mb-6 min-h-[200px]">
              {logoPreview ? (
                <Image
                  src={logoPreview}
                  alt="Logo preview"
                  width={150}
                  height={150}
                  className="max-w-full h-auto"
                />
              ) : (
                <div className="text-center">
                  <div className="text-gray-400 text-4xl mb-2">📷</div>
                  <p className="text-sm text-gray-500">No logo uploaded</p>
                </div>
              )}
            </div>

            {/* Favicon Preview */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Favicon Preview
              </p>
              <div className="flex items-center gap-2 p-3 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">
                {faviconPreview ? (
                  <>
                    <Image
                      src={faviconPreview}
                      alt="Favicon preview"
                      width={32}
                      height={32}
                      className="w-8 h-8"
                    />
                    <span className="text-sm">Favicon Ready</span>
                  </>
                ) : (
                  <p className="text-sm text-gray-500">No favicon uploaded</p>
                )}
              </div>
            </div>

            {/* Company Name Preview */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Company Name
              </p>
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                {companyName || 'Your Company'}
              </p>
            </div>

            {/* Site Title Preview */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Browser Title
              </p>
              <p className="text-sm text-gray-800 dark:text-gray-100 font-mono">
                {siteTitle || 'MailTemp - Admin Dashboard'}
              </p>
            </div>

            {/* Site Description Preview */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Site Description
              </p>
              <p className="text-sm text-gray-800 dark:text-gray-100 line-clamp-2">
                {siteDescription || 'Temporary Email Service Admin Panel'}
              </p>
            </div>

            {/* Current Status */}
            {branding && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Last updated: {new Date(branding.updated_at).toLocaleString()}
                </p>
              </div>
            )}
          </CardBox>
        </div>
      </div>
    </div>
  )
}

export default BrandingSettings
