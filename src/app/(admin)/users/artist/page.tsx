import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Artists' }

const ArtistsPage = () => {
  return (
    <>
      <PageTItle title="ARTISTS" />
      <RoleBasedUsersList roleKey="artist" />
    </>
  )
}

export default ArtistsPage
























