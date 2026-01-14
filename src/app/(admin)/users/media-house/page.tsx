import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Media Houses' }

const MediaHousesPage = () => {
  return (
    <>
      <PageTItle title="MEDIA HOUSES" />
      <RoleBasedUsersList roleKey="media-house" />
    </>
  )
}

export default MediaHousesPage
























