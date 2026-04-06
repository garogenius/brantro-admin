import React from 'react'
import PermissionsCard from './components/PermissionsCard'
import PermissionsList from './components/PermissionsList'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Permissions' }

const PermissionsPage = async () => {
  return (
    <>
      <PageTItle title="PERMISSIONS" />
      <PermissionsCard />
     
      {/* @ts-expect-error Async Server Component */}
      <PermissionsList />
    </>
  )
}

export default PermissionsPage
