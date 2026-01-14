import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RoleBasedUsersList from '../content/RoleBasedUsersList'

export const metadata: Metadata = { title: 'Radio Stations' }

const RadioStationsPage = () => {
  return (
    <>
      <PageTItle title="RADIO STATIONS" />
      <RoleBasedUsersList roleKey="radio-station" />
    </>
  )
}

export default RadioStationsPage
























