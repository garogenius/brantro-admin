import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Advertisers' }

const AdvertisersPage = () => {
  return (
    <>
      <PageTItle title="ADVERTISERS" />
      <RoleBasedUsersList roleKey="advertiser" />
    </>
  )
}

export default AdvertisersPage
























