import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AdCampaignList from './content/AdCampaignList'

export const metadata: Metadata = { title: 'Ad Campaigns' }

const AdCampaignsPage = () => {
    return (
        <>
            <PageTItle title="AD CAMPAIGNS" />
            <AdCampaignList mode="admin" />
        </>
    )
}

export default AdCampaignsPage
