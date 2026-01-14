import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Producers' }

const ProducersPage = () => {
  return (
    <>
      <PageTItle title="PRODUCERS" />
      <RoleBasedUsersList roleKey="producer" />
    </>
  )
}

export default ProducersPage
























