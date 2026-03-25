"use client";

import Image from "next/image";
import Link from "next/link";
import { useBranding } from "@/contexts/BrandingContext";

const FullLogo = () => {
  const { branding } = useBranding();

  return (
    <Link href={"/dashboard"}>
      {branding?.logo_url ? (
        <div className="flex items-center gap-2">
          <Image
            src={branding.logo_url}
            alt="logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <span className="text-lg font-semibold text-gray-800 dark:text-white hidden sm:inline">
            {branding.company_name}
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {/* Show company name as fallback when no logo */}
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {branding?.company_name?.charAt(0).toUpperCase() || "A"}
            </span>
          </div>
          <span className="text-lg font-semibold text-gray-800 dark:text-white hidden sm:inline">
            {branding?.company_name || "Admin Dashboard"}
          </span>
        </div>
      )}
    </Link>
  );
};

export default FullLogo;
