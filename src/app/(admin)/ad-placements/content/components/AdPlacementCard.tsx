"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency } from "@/types/utils";
import { Card, CardBody, Dropdown, DropdownMenu, DropdownToggle, Badge } from "react-bootstrap";
import { AdPlacementModel } from "@/types/ad-placement.model";

interface AdPlacementCardProps {
  placement: AdPlacementModel;
  onAccept?: (id: number) => void;
  onReject?: (id: number) => void;
  onComplete?: (id: number) => void;
  onView?: (id: number) => void;
  onUploadProof?: (id: number) => void;
}

const AdPlacementCard = ({
  placement,
  onAccept,
  onReject,
  onComplete,
  onView,
  onUploadProof,
}: AdPlacementCardProps) => {
  const { id, amount, scheduledDate, description, status, advertiser, adSlot } = placement;

  const getStatusBadge = () => {
    switch (status) {
      case 'REQUESTED':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Requested</Badge>;
      case 'PENDING':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
      case 'ACCEPTED':
        return <Badge bg="success">Accepted</Badge>;
      case 'REJECTED':
        return <Badge bg="danger">Rejected</Badge>;
      case 'COMPLETED':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Completed</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const formatAmount = (amount: string | number) => {
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    return formatCurrency(numAmount);
  };

  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">
      <div className="bg-light rounded-top overflow-hidden" style={{ height: 140 }}>
        <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
          <IconifyIcon icon="solar:bag-smile-bold-duotone" className="fs-1" />
        </div>
      </div>

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1" style={{ minHeight: 200 }}>
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div className="text-dark fw-medium fs-16">Placement #{id}</div>
        </div>

        <div className="text-muted mt-1 small text-truncate" title={description}>{description || 'No description'}</div>

        {/* Advertiser Info */}
        {advertiser && (
          <div className="mt-2">
            <small className="text-muted d-block">Advertiser: <span className="text-dark fw-medium">{advertiser.name}</span></small>
            <small className="text-muted d-block">Email: {advertiser.emailAddress}</small>
          </div>
        )}

        {/* Ad Slot Info */}
        {adSlot && (
          <div className="mt-2">
            <small className="text-muted d-block">Platforms: <span className="text-dark">{adSlot.platforms?.join(', ')}</span></small>
            <small className="text-muted d-block">Content Types: <span className="text-dark">{adSlot.contentTypes?.join(', ')}</span></small>
          </div>
        )}

        <div className="d-flex align-items-center justify-content-between mt-2 flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <h4 className="mb-0 fw-semibold text-dark">{formatAmount(amount)}</h4>
          </div>
          <div className="text-muted small">
            {new Date(scheduledDate).toLocaleDateString()}
          </div>
        </div>

        <div className="mt-3 d-flex gap-2 mt-auto">
          <Dropdown>
            <DropdownToggle
              as={"a"}
              className="btn btn-soft-primary border border-primary-subtle content-none"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>
            <DropdownMenu>
              {status === 'ACCEPTED' && onComplete && (
                <button onClick={() => onComplete(id)} className="dropdown-item text-primary">
                  <IconifyIcon icon="bx:check-circle" className="me-2" />
                  Mark as Completed
                </button>
              )}
              {(status !== 'REJECTED') && onUploadProof && (
                <>
                  {status === 'ACCEPTED' && onComplete && <hr className="dropdown-divider" />}
                  <button onClick={() => onUploadProof(id)} className="dropdown-item text-info">
                    <IconifyIcon icon="bx:upload" className="me-2" />
                    Upload Proof
                  </button>
                </>
              )}
              {onView && (
                <>
                  {(status === 'ACCEPTED' && onComplete) || ((status !== 'REJECTED') && onUploadProof) ? <hr className="dropdown-divider" /> : null}
                  <button onClick={() => onView(id)} className="dropdown-item">
                    <IconifyIcon icon="bx:show" className="me-2" />
                    View Details
                  </button>
                </>
              )}
            </DropdownMenu>
          </Dropdown>

          {/* Show Accept/Reject buttons when PENDING or REQUESTED */}
          {(status === 'PENDING' || status === 'REQUESTED') ? (
            <>
              {onAccept && (
                <button
                  onClick={() => onAccept(id)}
                  className="btn btn-success d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                >
                  <IconifyIcon icon="bx:check" className="align-middle" /> Accept
                </button>
              )}
              {onReject && (
                <button
                  onClick={() => onReject(id)}
                  className="btn btn-danger d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                >
                  <IconifyIcon icon="bx:x" className="align-middle" /> Reject
                </button>
              )}
            </>
          ) : (
            /* Show Completed and View when ACCEPTED or COMPLETED */
            <>
              {status === 'ACCEPTED' && onComplete && (
                <button
                  onClick={() => onComplete(id)}
                  className="btn btn-primary d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                >
                  <IconifyIcon icon="bx:check-circle" className="align-middle" /> Complete
                </button>
              )}
              {onView && (
                <button
                  onClick={() => onView(id)}
                  className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                >
                  <IconifyIcon icon="bx:show" className="align-middle" /> View
                </button>
              )}
            </>
          )}
        </div>

        <span className="position-absolute top-0 end-0 p-3">
          {getStatusBadge()}
        </span>
      </CardBody>
    </Card>
  );
};

export default AdPlacementCard;
