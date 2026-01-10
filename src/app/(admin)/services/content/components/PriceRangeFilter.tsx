"use client";

import Link from 'next/link'
import Nouislider from 'nouislider-react'
import { useState } from 'react'
import { Card, CardBody, CardFooter } from 'react-bootstrap'

interface PriceRangeFilterProps {
  initialMin?: number
  initialMax?: number
  min?: number
  max?: number
  onChange: (min: number, max: number) => void
}

const PriceRangeFilter: React.FC<PriceRangeFilterProps> = ({
  initialMin = 0,
  initialMax = 1500,
  min = 0,
  max = 1500,
  onChange,
}) => {
  const [selectedValue, setSelectedValue] = useState<[number, number]>([initialMin, initialMax])

  const handleSliderChange = (values: any) => {
    const v: [number, number] = [Math.round(values[0]), Math.round(values[1])]
    setSelectedValue(v)
  }

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value)
    if (val <= selectedValue[1]) setSelectedValue([val, selectedValue[1]])
  }
  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value)
    if (val >= selectedValue[0]) setSelectedValue([selectedValue[0], val])
  }

  return (
    <Card className="mt-4">
      <CardBody className="border-light">
        <Link
          href="#"
          className="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16 mb-0"
          data-bs-toggle="collapse"
          data-bs-target="#price"
        >
          Product Price
          <i className="bx bx-chevron-down ms-auto fs-20" />
        </Link>
        <div id="price" className="collapse show">
          <div className="categories-list d-flex flex-column gap-2 mt-2">
            <h5 className="text-dark fw-medium mt-1">Custom Price Range :</h5>
            <Nouislider
              range={{ min, max }}
              start={selectedValue}
              connect={true}
              className="product-price-range"
              onSlide={handleSliderChange}
              onChange={handleSliderChange}
            />
            <div className="formCost d-flex gap-2 align-items-center mt-2">
              <input
                className="form-control form-control-sm text-center"
                type="number"
                id="minCost"
                value={selectedValue[0]}
                onChange={handleMinChange}
              />
              <span className="fw-semibold text-muted">to</span>
              <input
                className="form-control form-control-sm text-center"
                type="number"
                id="maxCost"
                value={selectedValue[1]}
                onChange={handleMaxChange}
              />
            </div>
          </div>
        </div>
      </CardBody>
      <CardFooter>
        <button
          className="btn w-100"
          style={{ 
            backgroundColor: '#003380',
            borderColor: '#003380',
            color: '#ffffff',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#002966';
            e.currentTarget.style.borderColor = '#002966';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#003380';
            e.currentTarget.style.borderColor = '#003380';
          }}
          onClick={() => onChange(selectedValue[0], selectedValue[1])}
        >
          Apply
        </button>
      </CardFooter>
    </Card>
  )
}

export default PriceRangeFilter
