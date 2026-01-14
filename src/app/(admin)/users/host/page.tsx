import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Hosts' }

const HostsPage = () => {
  return (
    <>
      <PageTItle title="HOSTS" />
      <RoleBasedUsersList roleKey="host" />
    </>
  )
}

export default HostsPage
























