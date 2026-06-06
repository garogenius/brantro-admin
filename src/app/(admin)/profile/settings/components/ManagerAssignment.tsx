"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Row, Col, Button, Spinner, Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useUsers from "@/hooks/useUsers";
import { UserModel } from "@/types/user.model";
import SelectFormInput from "@/components/form/SelectFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

const schema = z.object({
  managerId: z.string().min(1, "Please select a manager"),
  remark: z.string().optional(),
});

type AssignValues = z.infer<typeof schema>;

interface ManagerAssignmentProps {
  user: UserModel;
  asModal?: boolean;
}

const ManagerAssignment = ({ user, asModal }: ManagerAssignmentProps) => {
  const { users: managers, fetching: fetchingManagers, getUsers, assignManager, loading } = useUsers({ role: "TALENT_MANAGER" }, 100);
  const [isChanging, setIsChanging] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { control, handleSubmit, reset } = useForm<AssignValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      managerId: "",
      remark: "",
    },
  });

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const onSubmit = handleSubmit(async (values) => {
    const success = await assignManager(user.id, parseInt(values.managerId), values.remark || "");
    if (success) {
      reset();
      setIsChanging(false);
      setShowModal(false);
      window.location.reload(); // Reload to fetch the latest user info
    }
  });

  const formatOptionLabel = (option: any) => (
    <div className="d-flex align-items-center gap-2 py-1">
      <div className="avatar-sm flex-shrink-0 bg-light-subtle d-flex align-items-center justify-content-center rounded-circle overflow-hidden" style={{ width: 32, height: 32 }}>
        {option.avatarUrl ? (
          <img src={option.avatarUrl} alt={option.label} className="img-fluid w-100 h-100 object-fit-cover" />
        ) : (
          <IconifyIcon icon="solar:user-bold-duotone" className="text-primary" />
        )}
      </div>
      <div className="lh-sm">
        <div className="fw-medium text-dark mb-1">{option.label}</div>
        <div className="small text-muted" style={{ fontSize: "12px" }}>{option.email}</div>
      </div>
    </div>
  );

  const managerOptions = managers.map((m) => ({
    label: m.name,
    value: m.id.toString(),
    email: m.emailAddress,
    avatarUrl: m.avatarUrl,
  }));

  const currentManager = (user as any).manager;

  const content = (
    <Card className={asModal ? "border-0 shadow-none mb-0" : ""}>
      {!asModal && (
        <CardHeader>
          <CardTitle as="h4">Assign Talent Manager</CardTitle>
        </CardHeader>
      )}
      <CardBody className={asModal ? "px-0 pb-0 pt-2" : ""}>
        <p className="text-muted mb-4">
          You can assign a talent manager to help manage your activities on the platform.
        </p>

        {currentManager && !isChanging ? (
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 p-3 border rounded mb-3">
            <div className="d-flex align-items-center gap-3 flex-grow-1 overflow-hidden">
              <div className="avatar-md flex-shrink-0 bg-light d-flex align-items-center justify-content-center rounded-circle overflow-hidden">
                {currentManager.avatarUrl ? (
                  <img src={currentManager.avatarUrl} alt={currentManager.name} className="img-fluid w-100 h-100 object-fit-cover" />
                ) : (
                  <IconifyIcon icon="solar:user-bold-duotone" className="fs-24 text-primary" />
                )}
              </div>
              <div className="overflow-hidden">
                <h5 className="mb-1 text-truncate">{currentManager.name}</h5>
                <p className="mb-0 text-muted fs-14 text-truncate">{currentManager.emailAddress}</p>
              </div>
            </div>
            <Button variant="outline-primary" className="flex-shrink-0 text-nowrap" onClick={() => setIsChanging(true)}>
              Change Manager
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <Row>
              <Col md={12}>
                <SelectFormInput
                  control={control}
                  name="managerId"
                  label="Select Manager"
                  placeholder="Choose a manager"
                  options={managerOptions}
                  isSearchable
                  formatOptionLabel={formatOptionLabel}
                />
                {fetchingManagers && <Spinner size="sm" className="ms-2 mt-2" />}
              </Col>
              <Col md={12} className="mt-3">
                <TextAreaFormInput
                  control={control}
                  name="remark"
                  label="Remark / Note (Optional)"
                  placeholder="E.g. Manage my account as discussed"
                  rows={3}
                />
              </Col>
            </Row>

            <div className="mt-4 text-end">
              {currentManager && (
                <Button variant="light" className="me-2" onClick={() => setIsChanging(false)}>
                  Cancel
                </Button>
              )}
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? <Spinner size="sm" className="me-1" /> : <IconifyIcon icon="bx:user-plus" className="me-1" />}
                {currentManager ? "Change Manager" : "Assign Manager"}
              </Button>
            </div>
          </form>
        )}
      </CardBody>
    </Card>
  );

  if (asModal) {
    return (
      <>
        <Button variant="primary" className="mb-3 d-inline-flex align-items-center gap-1" onClick={() => setShowModal(true)}>
          <IconifyIcon icon="bx:user-plus" className="fs-18" />
          {currentManager ? "View / Change Manager" : "Assign Manager"}
        </Button>

        <Modal show={showModal} onHide={() => { setShowModal(false); setIsChanging(false); }} centered enforceFocus={false}>
          <Modal.Header closeButton>
            <Modal.Title as="h5">Talent Manager Settings</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {content}
          </Modal.Body>
        </Modal>
      </>
    );
  }

  return (
    <Row className="mt-4">
      <Col xl={12}>
        {content}
      </Col>
    </Row>
  );
};

export default ManagerAssignment;
