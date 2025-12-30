"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency } from "@/types/utils";
import Link from "next/link";
import { Card, CardBody, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";

export interface CampaignCardModel {
  id: number;
  title: string;
  objective: string;
  rateUnit: string;
  rateAmount: number;
  startDate: string;
  endDate: string;
  status?: string;
  state?: string;
}

const CampaignCard = ({
  campaign,
  onDelete,
  onView,
}: {
  campaign: CampaignCardModel;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}) => {
  const { id, title, objective, rateAmount, rateUnit, startDate, endDate, status, state } = campaign;

  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">
      <div className="bg-light rounded-top overflow-hidden" style={{ height: 140 }}>
        <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
          <IconifyIcon icon="solar:megaphone-bold-duotone" className="fs-1" />
        </div>
      </div>

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1" style={{ minHeight: 160 }}>
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Link href={`/campaigns/${id}`} className="text-dark fw-medium fs-16 text-truncate" title={title}>
            {title}
          </Link>

         
        </div>

        <div className="text-muted mt-1 small text-truncate" title={objective}>{objective}</div>

        <div className="d-flex align-items-center justify-content-between mt-2 flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <h4 className="mb-0 fw-semibold text-dark">{formatCurrency(rateAmount) ?? 0}</h4>
            <small className="text-muted">/ {rateUnit?.toString()?.toLowerCase?.()}</small>
          </div>
          <div className="text-muted small">
            {new Date(startDate).toLocaleDateString()} - {new Date(endDate).toLocaleDateString()}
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
              <Link href={`/campaigns/update/${id}`} className="dropdown-item">
                Update
              </Link>
              <Link href={`/campaigns/${id}`} className="dropdown-item">
                Overview
              </Link>
              <button onClick={() => onDelete && onDelete(id)} className="dropdown-item text-danger">
                Delete
              </button>
            </DropdownMenu>
          </Dropdown>
          <button
            onClick={() => onView && onView(id)}
            className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 w-100"
          >
            <IconifyIcon icon="bx:show" className="align-middle" /> View
          </button>
        </div>

        <span className="position-absolute top-0 end-0 p-3 d-flex flex-column align-items-end gap-1">
          {/* {status && <span className="badge bg-primary text-light text-uppercase">{status}</span>} */}
          {state && <span className="badge bg-success-subtle text-success text-uppercase">{state}</span>}
        </span>
      </CardBody>
    </Card>
  );
};

export default CampaignCard;
