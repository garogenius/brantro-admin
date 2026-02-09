import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AdCampaignDetails from '../content/AdCampaignDetails'

export const metadata: Metadata = { title: 'Ad Campaign Details' }

const AdCampaignDetailsPage = () => {
    return (
        <>
            <PageTItle title="AD CAMPAIGN DETAILS" />
            <AdCampaignDetails />
        </>
    )
}

export default AdCampaignDetailsPage
