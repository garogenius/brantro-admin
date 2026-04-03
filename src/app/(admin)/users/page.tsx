"use client";

import PageTItle from '@/components/PageTItle'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import UsersList from './content/UsersList'

const UsersPageContent = () => {
  return (
    <>
      <PageTItle title="USERS" />
      <UsersList />
    </>
  )
}

const UsersPage = () => {
  return (
    <Suspense fallback={<div>Loading users...</div>}>
      <UsersPageContent />
    </Suspense>
  )
}

export default UsersPage
