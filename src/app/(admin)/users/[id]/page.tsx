import { Metadata } from 'next'
import PageTItle from '@/components/PageTItle'
import dynamic from 'next/dynamic'

const UserDetails = dynamic(() => import('../content/UserDetails'), { ssr: false })

export const metadata: Metadata = { title: 'User Details' }

const UserDetailsPage = () => {
  return (
    <>
      <PageTItle title="USER DETAILS" />
      <UserDetails />
    </>
  )
}

export default UserDetailsPage
