import logoDark from '@/assets/images/logo-sm.png'
import AppProvidersWrapper from '@/components/wrappers/AppProvidersWrapper'
import type { Metadata } from 'next'

import Image from 'next/image'
import NextTopLoader from 'nextjs-toploader'
import '@/assets/scss/app.scss'
import { DEFAULT_PAGE_TITLE } from '@/context/constants'
import { Toaster } from "react-hot-toast";
import { ConfirmProvider } from '@/components/providers/ConfirmProvider'

// Use custom font variables from app.scss

export const metadata: Metadata = {
  title: {
    template: '%s | Advertise on Digital Screens in Just a Few Clicks',
    default: DEFAULT_PAGE_TITLE,
  },
  description: 'Brantro connects brands to digital screen owners—making outdoor advertising as simple as running a social media ad.',
}

const splashScreenStyles = `
#splash-screen {
  position: fixed;
  top: 50%;
  left: 50%;
  background: white;
  display: flex;
  height: 100%;
  width: 100%;
  transform: translate(-50%, -50%);
  align-items: center;
  justify-content: center;
  z-index: 9999;
  opacity: 1;
  transition: all 15s linear;
  overflow: hidden;
}

#splash-screen.remove {
  animation: fadeout 0.7s forwards;
  z-index: 0;
}

@keyframes fadeout {
  to {
    opacity: 0;
    visibility: hidden;
  }
}
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" sizes="any" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <style suppressHydrationWarning>{splashScreenStyles}</style>
      </head>

      <body>
        <div id="splash-screen">
          <Image alt="Logo" width={112} height={24} src={logoDark} style={{ height: '7%', width: 'auto' }} priority />
        </div>
        <NextTopLoader color="#ff6c2f" showSpinner={false} />
        <div id="__next_splash">
          <Toaster position="top-right" />
          <ConfirmProvider>
            <AppProvidersWrapper>{children}</AppProvidersWrapper>
          </ConfirmProvider>
        </div>
      </body>
    </html>
  )
}
