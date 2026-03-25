'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export interface BrandingSettings {
  id: string
  admin_id: string
  company_name: string
  logo_url: string | null
  logo_filename: string | null
  brand_color: string
  favicon_url: string | null
  favicon_filename: string | null
  site_title: string
  site_description: string
  created_at: string
  updated_at: string
}

interface BrandingContextType {
  branding: BrandingSettings | null
  loading: boolean
  error: string | null
  updateBranding: (data: Partial<BrandingSettings>) => Promise<void>
  uploadLogo: (file: File) => Promise<string>
  uploadFavicon: (file: File) => Promise<string>
  refetchBranding: () => Promise<void>
}

const BrandingContext = createContext<BrandingContextType>({
  branding: null,
  loading: true,
  error: null,
  updateBranding: async () => {},
  uploadFavicon: async () => '',
  uploadLogo: async () => '',
  refetchBranding: async () => {},
})

export const useBranding = () => {
  const context = useContext(BrandingContext)
  if (!context) {
    throw new Error('useBranding must be used within BrandingProvider')
  }
  return context
}

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const [branding, setBranding] = useState<BrandingSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  // Fetch branding settings
  const fetchBranding = async () => {
    try {
      setLoading(true)
      setError(null)
      console.log('[BrandingContext] Starting fetch...')

      const { data: { user } } = await supabase.auth.getUser()
      console.log('[BrandingContext] User:', user?.id || 'null')
      
      if (!user) {
        console.warn('[BrandingContext] No user, skipping fetch')
        setLoading(false)
        return
      }

      const { data, error: fetchError } = await supabase
        .from('company_settings')
        .select('*')
        .eq('admin_id', user.id)
        .single()

      console.log('[BrandingContext] Fetch result:', { data, error: fetchError })

      if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 = no rows
        console.error('[BrandingContext] Fetch error:', fetchError)
        throw fetchError
      }

      if (data) {
        console.log('[BrandingContext] Found existing branding:', data.company_name)
        setBranding(data)
      } else {
        console.log('[BrandingContext] No branding found, creating default...')
        // Create default branding if none exists
        const { data: newBranding, error: createError } = await supabase
          .from('company_settings')
          .insert({
            admin_id: user.id,
            company_name: 'Admin Dashboard',
            brand_color: '#1F2937'
          })
          .select()
          .single()

        if (createError) {
          console.error('[BrandingContext] Create error:', createError)
          throw createError
        }
        if (newBranding) {
          console.log('[BrandingContext] Created new branding:', newBranding.company_name)
          setBranding(newBranding)
        }
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to fetch branding'
      console.error('[BrandingContext] Error:', errorMsg)
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  // Update branding settings
  const updateBranding = async (data: Partial<BrandingSettings>) => {
    try {
      setError(null)

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      const { error: updateError } = await supabase
        .from('company_settings')
        .update(data)
        .eq('admin_id', user.id)

      if (updateError) throw updateError

      console.log('[BrandingContext] Updated successfully, refetching...')
      await fetchBranding()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to update branding'
      console.error('[BrandingContext] Update error:', errorMsg)
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  // Upload logo to Supabase Storage
  const uploadLogo = async (file: File): Promise<string> => {
    try {
      console.log('[BrandingContext] Starting logo upload:', file.name)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      // Create unique filename - simple format without path structure
      const timestamp = Date.now()
      const extension = file.name.split('.').pop() || 'png'
      const filename = `logo-${user.id}-${timestamp}.${extension}`
      console.log('[BrandingContext] Upload filename:', filename)

      // Upload to storage with upsert to replace old logo
      const { data, error: uploadError } = await supabase.storage
        .from('logos')
        .upload(filename, file, { 
          upsert: true,
          contentType: file.type
        })

      if (uploadError) {
        console.error('[BrandingContext] Upload error:', uploadError)
        throw new Error(uploadError.message || 'Failed to upload logo to storage')
      }
      console.log('[BrandingContext] Upload successful, data:', data)

      if (!data) {
        throw new Error('Upload succeeded but no data returned')
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('logos')
        .getPublicUrl(filename)

      // Before saving new logo URL, delete old logo if it exists
      if (branding?.logo_filename) {
        try {
          await supabase.storage
            .from('logos')
            .remove([branding.logo_filename])
        } catch (deleteErr) {
          console.warn('Failed to delete old logo:', deleteErr)
          // Don't fail if deletion fails
        }
      }

      // Update database with logo info
      await updateBranding({
        logo_url: publicUrl,
        logo_filename: filename
      })

      return publicUrl
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to upload logo'
      console.error('Logo upload error:', errorMsg)
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  // Upload favicon to Supabase Storage
  const uploadFavicon = async (file: File): Promise<string> => {
    try {
      console.log('[BrandingContext] Starting favicon upload:', file.name)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      // Create unique filename
      const timestamp = Date.now()
      const extension = file.name.split('.').pop() || 'ico'
      const filename = `favicon-${user.id}-${timestamp}.${extension}`
      console.log('[BrandingContext] Upload favicon filename:', filename)

      // Upload to storage with upsert to replace old favicon
      const { data, error: uploadError } = await supabase.storage
        .from('logos')
        .upload(filename, file, { 
          upsert: true,
          contentType: file.type
        })

      if (uploadError) {
        console.error('[BrandingContext] Favicon upload error:', uploadError)
        throw new Error(uploadError.message || 'Failed to upload favicon to storage')
      }
      console.log('[BrandingContext] Favicon upload successful, data:', data)

      if (!data) {
        throw new Error('Upload succeeded but no data returned')
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('logos')
        .getPublicUrl(filename)

      // Before saving new favicon URL, delete old favicon if it exists
      if (branding?.favicon_filename) {
        try {
          await supabase.storage
            .from('logos')
            .remove([branding.favicon_filename])
        } catch (deleteErr) {
          console.warn('Failed to delete old favicon:', deleteErr)
        }
      }

      // Update database with favicon info
      await updateBranding({
        favicon_url: publicUrl,
        favicon_filename: filename
      })

      return publicUrl
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to upload favicon'
      console.error('Favicon upload error:', errorMsg)
      setError(errorMsg)
      throw new Error(errorMsg)
    }
  }

  // Refetch branding
  const refetchBranding = async () => {
    await fetchBranding()
  }

  useEffect(() => {
    fetchBranding()
  }, [])

  return (
    <BrandingContext.Provider
      value={{
        branding,
        loading,
        error,
        updateBranding,
        uploadLogo,
        uploadFavicon,
        refetchBranding,
      }}
    >
      {children}
    </BrandingContext.Provider>
  )
}
