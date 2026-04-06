'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Row, Col } from 'react-bootstrap'
import { getProductData } from '@/helpers/data'
import { ProductType } from '@/types/data'

const ProductData = () => {
  const [productData, setProductData] = useState<ProductType[]>([])

  useEffect(() => {
    getProductData().then((data) => setProductData(data))
  }, [])

  return (
    <Row>
      <Col xs={12}>
        <div className="table-responsive table-borderless text-nowrap table-centered">
          <table className="table mb-0">
            <thead className="bg-light bg-opacity-50">
              <tr>
                <th className="border-0 py-2">Product Name</th>
                <th className="border-0 py-2">Quantity</th>
                <th className="border-0 py-2">Price</th>
                <th className="border-0 py-2">Tax</th>
                <th className="text-end border-0 py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {productData.slice(0, 4).map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded bg-light avatar d-flex align-items-center justify-content-center">
                        <Image src={item.image} alt="product-Image" className="avatar" />
                      </div>
                      <div>
                        <Link href="" className="text-dark fw-medium fs-15">
                          {item.title}
                        </Link>
                        <p className="text-muted mb-0 mt-1 fs-13">
                          <span>Size : </span>
                          {item.size}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>{item.quantity}</td>
                  <td>${item.price}.00</td>
                  <td>${item.tex}.00</td>
                  <td className="text-end">${item.total}.00</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Col>
    </Row>
  )
}

export default ProductData
