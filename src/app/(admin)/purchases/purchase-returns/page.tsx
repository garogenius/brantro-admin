import PageTItle from '@/components/PageTItle'
import ReturnDataList from './Components/ReturnDataList'
import ReturnDataCard from './Components/ReturnDataCard'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Purchase Returns' }

const PurchaseReturnsPage = async () => {
  return (
    <>
      <PageTItle title="PURCHASE ORDER" />
      <ReturnDataCard />
     
      <ReturnDataList />
    </>
  )
}

export default PurchaseReturnsPage
