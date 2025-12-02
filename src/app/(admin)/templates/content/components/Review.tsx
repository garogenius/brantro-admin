
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import { Card, CardBody, CardHeader, CardTitle, Col } from 'react-bootstrap'
import Link from 'next/link'
import avatar4 from '@/assets/images/users/avatar-4.jpg'
import avatar6 from '@/assets/images/users/avatar-6.jpg'
import useReviews from '@/hooks/useReviews'
import type { ReviewTargetType } from '@/types/review.model'
import { useEffect } from 'react'
import EmptyState from '@/components/EmptyState'

const Review = ({ targetType = 'TEMPLATE', targetId, fullWidth = false, colMd, colLg }: { targetType?: ReviewTargetType; targetId: number; fullWidth?: boolean; colMd?: number; colLg?: number }) => {
  const { reviews, getByTarget } = useReviews()

  useEffect(() => {
    if (!targetId) return
    getByTarget({ targetType, targetId, page: 0, size: 5 })
  }, [targetType, targetId, getByTarget])

  const fallbackAvatars = [avatar6, avatar4]

  const lgSize = fullWidth ? 12 : (typeof colLg === 'number' ? colLg : 6)
  const mdSize = fullWidth ? 12 : (typeof colMd === 'number' ? colMd : undefined)

  return (
    <Col lg={lgSize} {...(mdSize ? { md: mdSize } : {})}>
      <Card>
        <CardHeader>
          <CardTitle as={'h4'}>Top Review From World</CardTitle>
        </CardHeader>
        <CardBody>
          {(!reviews || reviews.length === 0) && (
            <EmptyState title="Reviews" message="No reviews found yet" />
          )}
          {(reviews || []).slice(0, 5).map((r, idx) => {
            const img = r.user?.avatarUrl || null
            const name = r.user?.name || r.user?.emailAddress || String(r.userId || '')
            const email = r.user?.emailAddress
            const ratingNum = Number((r as any)?.rating ?? 0)
            const reviewText = (r as any)?.reviewText ?? r.comment ?? ''
            const reviewedIn = (r as any)?.targetType || targetType
            const createdAt = r.createdAt ? new Date(r.createdAt) : null

            return (
              <>
                <div className="d-flex align-items-center gap-2">
                  {img ? (
                    <Image src={img} alt="avatar" width={48} height={48} className="avatar-md rounded-circle" />
                  ) : (
                    <span className="avatar-md rounded-circle d-inline-flex align-items-center justify-content-center bg-light-subtle">
                      <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-24" />
                    </span>
                  )}
                  <div>
                    <h5 className="mb-0">{name}</h5>
                    {email && <div className="small text-muted">{email}</div>}
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 mt-3 mb-1">
                  <ul className="d-flex text-warning m-0 fs-20 list-unstyled">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <li key={i}>
                        <IconifyIcon icon={i < Math.floor(ratingNum) ? 'bxs:star' : i < ratingNum ? 'bxs:star-half' : 'bx:star'} />
                      </li>
                    ))}
                  </ul>
                  <p className="fw-medium mb-0 text-dark fs-15">{(r as any)?.title || 'Excellent Quality'}</p>
                </div>
                <p className="mb-0 text-dark fw-medium fs-15">
                  Reviewed in {reviewedIn}{createdAt ? ` on ${createdAt.toLocaleDateString('en-us', { day: 'numeric', month: '2-digit', year: 'numeric' })}` : ''}
                </p>
                <p className="text-muted">{reviewText}</p>
                <div className="mt-2">
                  <Link href="" className="fs-14 me-3 text-muted">
                    <IconifyIcon icon="bx-like" /> Helpful
                  </Link>
                  <Link href="" className="fs-14 text-muted">
                    Report
                  </Link>
                </div>
                {reviews.length - 1 != idx && <hr className="my-3" />}
              </>
            )
          })}
        </CardBody>
      </Card>
    </Col>
  )
}

export default Review
