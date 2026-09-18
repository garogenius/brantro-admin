import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import NotificationsList from './contents/NotificationsList'

export const metadata: Metadata = { title: 'Notifications' }

const NotificationsPage = () => {
  return (
    <>
      <PageTItle title="NOTIFICATIONS" />
      <NotificationsList />
    </>
  )
}

export default NotificationsPage
