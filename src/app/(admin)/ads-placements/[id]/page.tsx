import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AdPlacementDetails from '../content/AdPlacementDetails'

export const metadata: Metadata = { title: 'Ad Placement Details' }

const AdPlacementDetailsPage = () => {
  return (
    <>
      <PageTItle title="AD PLACEMENT DETAILS" />
      <AdPlacementDetails />
    </>
  )
}

export default AdPlacementDetailsPage