"use client";

import PageTItle from '@/components/PageTItle'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const UserDetails = dynamic(() => import('../../users/content/UserDetails'), { ssr: false })

const UserDetailsPageContent = () => {
  return (
    <>
      <PageTItle title="USER DETAILS" />
      <UserDetails />
    </>
  )
}

const UserDetailsPage = () => {
  return (
    <Suspense fallback={<div>Loading user details...</div>}>
      <UserDetailsPageContent />
    </Suspense>
  )
}

export default UserDetailsPage
