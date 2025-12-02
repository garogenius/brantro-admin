import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import FAQList from './contents/FAQList'

export const metadata: Metadata = { title: 'FAQ List' }

const FAQListPage = () => {
  return (
    <>
      <PageTItle title="FAQS LIST" />
      <FAQList />
    </>
  )
}

export default FAQListPage
