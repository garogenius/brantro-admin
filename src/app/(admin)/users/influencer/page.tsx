import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Influencers' }

const InfluencersPage = () => {
  return (
    <>
      <PageTItle title="INFLUENCERS" />
      <RoleBasedUsersList roleKey="influencer" />
    </>
  )
}

export default InfluencersPage
























