import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

interface BrandLogoProps {
  inverted?: boolean
  className?: string
  name?: string
  logoLightUrl?: string
  logoDarkUrl?: string
}

export function BrandLogo({
  inverted = false,
  className,
  name = "RT TECH SERVICES AND SUPPLIES LTD",
  logoLightUrl = "/images/logo-light.png",
  logoDarkUrl = "/images/logo-dark.png",
}: BrandLogoProps) {
  const lightSrc = logoLightUrl || "/images/logo-light.png"
  const darkSrc = logoDarkUrl || lightSrc || "/images/logo-dark.png"

  return (
    <Link
      href="/"
      aria-label={`${name} — Home`}
      className={cn(
        "inline-flex shrink-0 items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {inverted ? (
        <Image
          src={darkSrc}
          alt={name}
          width={816}
          height={278}
          className="h-11 w-auto object-contain sm:h-12"
          priority
        />
      ) : (
        <>
          <Image
            src={lightSrc}
            alt={name}
            width={816}
            height={278}
            className="h-10 w-auto object-contain sm:h-11 md:h-12 dark:hidden"
            priority
          />
          <Image
            src={darkSrc}
            alt={name}
            width={816}
            height={278}
            className="hidden h-10 w-auto object-contain sm:h-11 md:h-12 dark:block"
            priority
          />
        </>
      )}
    </Link>
  )
}
