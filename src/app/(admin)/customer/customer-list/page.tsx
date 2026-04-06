import React from 'react'
import CustomerDataCard from './components/CustomerDataCard'
import CustomerDataList from './components/CustomerDataList'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Customer' }

const CustomerPage = async () => {
  return (
    <>
      <PageTItle title="CUSTOMER LIST" />
      <CustomerDataCard />
     
      {/* @ts-expect-error Async Server Component */}
      <CustomerDataList />
    </>
  )
}

export default CustomerPage
