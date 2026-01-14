import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'TV Stations' }

const TVStationsPage = () => {
  return (
    <>
      <PageTItle title="TV STATIONS" />
      <RoleBasedUsersList roleKey="tv-station" />
    </>
  )
}

export default TVStationsPage
























