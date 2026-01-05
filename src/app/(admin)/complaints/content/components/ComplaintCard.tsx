"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Link from "next/link";
import { Badge, Card, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "react-bootstrap";

export interface ComplaintCardModel {
  id: number;
  title: string;
  description?: string;
  department: string;
  status?: string;
  code?: string | number;
  createdAt?: string;
}

const ComplaintCard = ({
  complaint,
  onEdit,
  onDelete,
  onView,
}: {
  complaint: ComplaintCardModel;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}) => {
  const { id, title, description, department, status, code, createdAt } = complaint;

  const snippet = (text?: string, words = 10) => {
    if (!text) return "";
    const parts = text.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean);
    if (parts.length <= words) return parts.join(" ");
    return parts.slice(0, words).join(" ") + "...";
  };

  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Body className="d-flex flex-column" style={{ minHeight: 220 }}>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <Link href={`/complaints/${id}`} className="text-dark fw-semibold fs-18 text-truncate" title={title}>
              {title}
            </Link>
            {description && (
              <div className="text-muted small mt-1 text-truncate" title={snippet(description, 20)}>
                {snippet(description, 10)}
              </div>
            )}
            <div className="d-flex flex-wrap gap-1 mt-1">
              <Badge bg="secondary" pill>{department}</Badge>
              {status && <Badge pill style={{ backgroundColor: '#003380', color: '#fff' }}>{status}</Badge>}
            </div>
          </div>

          <Dropdown align="end">
            <DropdownToggle
              variant="light"
              className="btn-icon rounded-sm border-0 p-1 text-center d-flex align-items-center justify-content-center"
            >
              <IconifyIcon icon="solar:menu-dots-bold" width={20} height={20} />
            </DropdownToggle>

            <DropdownMenu>
              <DropdownItem onClick={() => onEdit && onEdit(id)}>
                <IconifyIcon icon="solar:pen-2-broken" className="me-2" />
                Change Status
              </DropdownItem>
              <DropdownItem onClick={() => onView && onView(id)}>
                <IconifyIcon icon="bx:show" className="me-2" />
                Overview
              </DropdownItem>
              <DropdownItem onClick={() => onDelete && onDelete(id)} className="text-danger">
                <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="me-2" />
                Delete
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        <div className="text-muted small mt-2 d-flex justify-content-between align-items-center">
          <span>#{code}</span>
          {createdAt && <span>Created: {new Date(createdAt).toLocaleDateString()}</span>}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ComplaintCard;
