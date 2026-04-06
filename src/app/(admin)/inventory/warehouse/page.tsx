import PageTItle from '@/components/PageTItle'
import StockData from './components/StockData'
import WarehouseList from './components/WarehouseList'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Warehouse' }

const WarehousePage = async () => {
  return (
    <>
      <PageTItle title="WAREHOUSE LIST" />
      <StockData />
     
      {/* @ts-expect-error Async Server Component */}
      <WarehouseList />
    </>
  )
}

export default WarehousePage
