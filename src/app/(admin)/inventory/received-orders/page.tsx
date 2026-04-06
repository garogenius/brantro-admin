import React from 'react'
import ReceivedOrdersDetails from './components/ReceivedOrdersDetails'
import ReceivedOrderData from './components/ReceivedOrderData'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Received Orders' }

const ReceivedOrdersPage = async () => {
  return (
    <>
      <PageTItle title="RECEIVED ORDERS" />
      <ReceivedOrdersDetails />
     
      {/* @ts-expect-error Async Server Component */}
      <ReceivedOrderData />
    </>
  )
}

export default ReceivedOrdersPage
