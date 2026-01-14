import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'UGC Creators' }

const UGCCreatorsPage = () => {
  return (
    <>
      <PageTItle title="UGC CREATORS" />
      <RoleBasedUsersList roleKey="ugc-creator" />
    </>
  )
}

export default UGCCreatorsPage
























