'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useBranding } from '@/contexts/BrandingContext'

const Logo = () => {
  const { branding } = useBranding()

  return (
    <Link href={'/dashboard'}>
      {branding?.logo_url ? (
        <Image
          src={branding.logo_url}
          alt="logo"
          width={40}
          height={40}
          className="object-contain"
        />
      ) : (
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">
            {branding?.company_name?.charAt(0).toUpperCase() || "A"}
          </span>
        </div>
      )}
    </Link>
  )
}

export default Logo
