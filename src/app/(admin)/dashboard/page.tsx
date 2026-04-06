import { Row } from 'react-bootstrap'
import Conversions from './components/Conversions'
import Orders from './components/Orders'
import Stats from './components/Stats'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dashboard' }

async function DashboardPage() {
  return (
    <>
      <Row>
        <Stats />
        <Conversions />
       
        {/* @ts-expect-error Async Server Component */}
        <Orders />
      </Row>
    </>
  )
}

export default DashboardPage
