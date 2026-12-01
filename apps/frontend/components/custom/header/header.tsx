'use client'

import Image from 'next/image'
import Link from 'next/link'

import { SearchField } from '@/components/custom/fields/search-field'
import { HeaderCta } from '@/components/custom/header/header-cta'

function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-35 flex-col items-center gap-5 bg-primary py-4 text-white after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:z-1 after:h-4 after:bg-gradient-to-b after:from-primary after:from-40% after:to-transparent after:content-[''] md:h-30 md:flex-row md:py-8 after:md:h-8">
      {/* App logo */}
      <Link href={'/'} className="relative aspect-[2.69/1] h-full">
        <Image src={'/on-mange-quoooi-logo.svg'} fill alt="Logo de 'On mange quoi ?'" />
      </Link>

      <div className="flex w-full items-center gap-5">
        {/* Search bar */}
        <div className="w-full">
          <SearchField />
        </div>

        {/* Actions */}
        <HeaderCta />
      </div>
    </header>
  )
}

export { Header }
