import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AdPlacementList from './content/AdPlacementList'

export const metadata: Metadata = { title: 'Ads Placements' }

const AdPlacementsPage = () => {
  return (
    <>
      <PageTItle title="ADS PLACEMENTS" />
      <AdPlacementList />
    </>
  )
}

export default AdPlacementsPage
