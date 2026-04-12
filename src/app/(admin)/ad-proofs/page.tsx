import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AdProofList from './content/AdProofList'

export const metadata: Metadata = { title: 'Ads Proofs' }

const AdProofsPage = () => {
  return (
    <>
      <PageTItle title="ADS PROOFS" />
      <AdProofList />
    </>
  )
}

export default AdProofsPage
