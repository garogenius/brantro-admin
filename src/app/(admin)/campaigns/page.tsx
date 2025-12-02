import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import CampaignList from './content/CampaignList'

export const metadata: Metadata = { title: 'Campaigns' }

const CampaignsPage = () => {
  return (
    <>
      <PageTItle title="CAMPAIGNS" />
      <CampaignList />
    </>
  )
}

export default CampaignsPage
