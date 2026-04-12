import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AdSlotList from './content/AdSlotList'

export const metadata: Metadata = { title: 'Ads Slots' }

const AdSlotsPage = () => {
  return (
    <>
      <PageTItle title="ADS SLOTS" />
      <AdSlotList />
    </>
  )
}

export default AdSlotsPage
