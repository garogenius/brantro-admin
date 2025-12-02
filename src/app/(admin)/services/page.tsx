import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import ServiceList from './content/ServiceList'

export const metadata: Metadata = { title: 'Service Grid' }

const ServicePage = () => {
  return (
    <>
      <PageTItle title="SERVICE GRID" />
      <ServiceList />
    </>
  )
}

export default ServicePage
