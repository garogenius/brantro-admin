import React from 'react'
import CouponsBoxs from './components/CouponsBoxs'
import CouponsDataList from './components/CouponsDataList'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Coupons List' }

const CouponsListPage = async () => {
  return (
    <>
      <PageTItle title="COUPONS" />
      <CouponsBoxs />
     
      {/* @ts-expect-error Async Server Component */}
      <CouponsDataList />
    </>
  )
}

export default CouponsListPage
