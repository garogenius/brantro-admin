import PageTItle from '@/components/PageTItle'
import OrdersDataCardPage from './components/OrdersDataCard'
import OrdersList from './components/OrdersList'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Orders List' }

async function OrdersListPage() {
  return (
    <>
      <PageTItle title="ORDERS LIST" />
      <OrdersDataCardPage />
     
      {/* @ts-expect-error Async Server Component */}
      <OrdersList />
    </>
  )
}

export default OrdersListPage
