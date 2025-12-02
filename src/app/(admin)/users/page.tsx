import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import UsersList from './content/UsersList'

export const metadata: Metadata = { title: 'Users' }

const UsersPage = () => {
  return (
    <>
      <PageTItle title="USERS" />
      <UsersList />
    </>
  )
}

export default UsersPage
