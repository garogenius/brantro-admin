import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import ServiceOrderDetails from '../content/ServiceOrderDetails'

export const metadata: Metadata = { title: 'Service Order Details' }

const ServiceOrderDetailsPage = () => {
  return (
    <>
      <PageTItle title="SERVICE ORDER DETAILS" />
      <ServiceOrderDetails />
    </>
  )
}

export default ServiceOrderDetailsPage














