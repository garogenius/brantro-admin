import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import MessagesList from './contents/MessagesList'

export const metadata: Metadata = { title: 'Contact Messages' }

const ContactsPage = () => {
  return (
    <>
      <PageTItle title="CONTACT MESSAGES" />
      <MessagesList />
    </>
  )
}

export default ContactsPage
