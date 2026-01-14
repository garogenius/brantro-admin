import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Talent Managers' }

const TalentManagersPage = () => {
  return (
    <>
      <PageTItle title="TALENT MANAGERS" />
      <RoleBasedUsersList roleKey="talent-manager" />
    </>
  )
}

export default TalentManagersPage
























