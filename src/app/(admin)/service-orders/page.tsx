import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import ServiceOrderList from './content/ServiceOrderList'

export const metadata: Metadata = { title: 'Service Orders' }

const ServiceOrdersPage = () => {
  return (
    <>
      <PageTItle title="SERVICE ORDERS" />
      <ServiceOrderList mode="admin" />
    </>
  )
}

export default ServiceOrdersPage














