import { Col, Row } from 'react-bootstrap'
import ProductList from './Components/ProductList'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Product List' }

async function ProductListPage() {
  return (
    <>
      <PageTItle title="PRODUCT LIST" />
      <Row>
        <Col xl={12}>
         
          {/* @ts-expect-error Async Server Component */}
          <ProductList />
        </Col>
      </Row>
    </>
  )
}

export default ProductListPage
