
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image, { StaticImageData } from 'next/image'
import { Card, CardBody, CardHeader, CardTitle, Col } from 'react-bootstrap'
import Link from 'next/link'
import { addOrSubtractDaysFromDate } from '@/utils/date'
import avatar4 from '@/assets/images/users/avatar-4.jpg'
import avatar6 from '@/assets/images/users/avatar-6.jpg'


export type ReviewType = {
  image: StaticImageData
  name: string
  rating: string
  description: string
  country: string
  date: Date
}

export const reviewData: ReviewType[] = [
  {
    image: avatar6,
    name: 'Henny K. Mark',
    rating: '4.5',
    description:
      'Medium thickness. Did not shrink after wash. Good elasticity . XL size Perfectly fit for 5.10 height and heavy body. Did not fade after wash. Only for maroon colour t-shirt colour lightly gone in first wash but not faded. I bought 5 tshirt of different colours. Highly recommended in so low price.',
    country: 'Canada',
    date: addOrSubtractDaysFromDate(1),
  },
  {
    image: avatar4,
    name: 'Henny K. Mark',
    rating: '4.5',
    description:
      'Medium thickness. Did not shrink after wash. Good elasticity . XL size Perfectly fit for 5.10 height and heavy body. Did not fade after wash. Only for maroon colour t-shirt colour lightly gone in first wash but not faded. I bought 5 tshirt of different colours. Highly recommended in so low price.',
    country: 'Canada',
    date: addOrSubtractDaysFromDate(5),
  },
]

const Review = () => {
  return (
    <Col lg={6}>
      <Card>
        <CardHeader>
          <CardTitle as={'h4'}>Top Review From World</CardTitle>
        </CardHeader>
        <CardBody>
          {reviewData.map((item, idx) => (
            <>
              <div className="d-flex align-items-center gap-2">
                <Image src={item.image} alt="avatar" className="avatar-md rounded-circle" />
                <div>
                  <h5 className="mb-0">{item.name}</h5>
                </div>
              </div>
              <div className="d-flex align-items-center gap-2 mt-3 mb-1">
                <ul className="d-flex text-warning m-0 fs-20 list-unstyled">
                  <li>
                    <IconifyIcon icon="bxs:star" />
                  </li>
                  <li>
                    <IconifyIcon icon="bxs:star" />
                  </li>
                  <li>
                    <IconifyIcon icon="bxs:star" />
                  </li>
                  <li>
                    <IconifyIcon icon="bxs:star" />
                  </li>
                  <li>
                    <IconifyIcon icon="bxs:star-half" />
                  </li>
                </ul>
                <p className="fw-medium mb-0 text-dark fs-15">Excellent Quality</p>
              </div>
              <p className="mb-0 text-dark fw-medium fs-15">
                Reviewed in {item.country} on {item.date.toLocaleString('en-us', { day: 'numeric', month: '2-digit', year: 'numeric' })}
              </p>
              <p className="text-muted">{item.description}</p>
              <div className="mt-2">
                <Link href="" className="fs-14 me-3 text-muted">
                  <IconifyIcon icon="bx-like" /> Helpful
                </Link>
                <Link href="" className="fs-14 text-muted">
                  Report
                </Link>
              </div>
              {reviewData.length - 1 != idx && <hr className="my-3" />}
            </>
          ))}
        </CardBody>
      </Card>
    </Col>
  )
}

export default Review
