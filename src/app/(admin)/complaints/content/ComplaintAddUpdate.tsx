"use client";

import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Col,
  Row,
  Button,
} from "react-bootstrap";
import { useEffect } from "react";
import AlertModal from "@/components/AlertModal";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import useComplaints from "@/hooks/useComplaints";

const ComplaintAddUpdate = ({ id }: { id?: number }) => {
  const {
    control,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    complaint,
    addComplaint,
    updateComplaint,
    getComplaintById,
  } = useComplaints();

  useEffect(() => {
    if (!id) return;
    getComplaintById(id);
  }, [id, getComplaintById]);

  useEffect(() => {
    if (!complaint) return;
    reset({
      title: complaint.title ?? "",
      description: complaint.description ?? "",
      department: complaint.department ?? "ENGINEERING",
      estateId: (complaint as any)?.estateId ?? undefined,
      photos: (complaint.photos as any) ?? [],
      photosInput: Array.isArray(complaint.photos)
        ? complaint.photos.join("\n")
        : "",
    });
  }, [complaint, reset]);

  return (
    <form onSubmit={id ? updateComplaint : addComplaint}>
      <AlertModal
        show={success}
        onClose={() => setSuccess(false)}
        title={id ? "Complaint Updated!" : "Complaint Created!"}
        message={
          id
            ? "Your complaint has been successfully updated."
            : "Your complaint has been successfully created."
        }
        type="success"
      />

      <Row>
        <Col xl={8}>
          <Card>
            <CardHeader>
              <CardTitle as="h4">
                {id ? "Update Complaint" : "Complaint Information"}
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                <Col lg={6}>
                  <TextFormInput
                    name="title"
                    label="Title"
                    placeholder="This title goes here"
                    control={control}
                  />
                </Col>
                <Col lg={6}>
                  <SelectFormInput
                    name="department"
                    label="Department"
                    control={control}
                    options={
                      [
                        { value: "MANAGEMENT", label: "Management" },
                        { value: "ENGINEERING", label: "Engineering" },
                        {
                          value: "TECHNICAL SUPPORT",
                          label: "Technical Support",
                        },
                        { value: "MARKETING", label: "Marketing" },
                      ] as any
                    }
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="estateId"
                    type="number"
                    label="Estate ID (optional)"
                    placeholder="1"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={12}>
                  <RichTextFormInput
                    name="description"
                    label="Description"
                    placeholder="Describe the complaint..."
                    control={control}
                    minHeight={220}
                    height={240}
                  />
                </Col>

                <Col lg={12}>
                  <TextFormInput
                    name="photosInput"
                    label="Photos (one URL per line, optional)"
                    placeholder={
                      "https://image.url/1.jpg\nhttps://image.url/2.png"
                    }
                    control={control}
                    as="textarea"
                    required={false}
                  />
                </Col>
              </Row>
            </CardBody>
            <CardFooter className="bg-light-subtle d-flex justify-content-end gap-2">
              <Button
                variant="outline-secondary"
                disabled={loading}
                onClick={() => reset()}
              >
                Reset
              </Button>
              <Button variant="primary" disabled={loading} type="submit">
                {loading
                  ? "Please wait..."
                  : id
                    ? "Update Complaint"
                    : "Create Complaint"}
              </Button>
            </CardFooter>
          </Card>
        </Col>

        <Col xl={4}>
          <Card>
            <CardHeader>
              <CardTitle as="h5" className="mb-0">
                Status
              </CardTitle>
            </CardHeader>
            <CardBody>
              <p className="text-muted mb-0">
                New complaints will start as PENDING. You can change status from
                the details page.
              </p>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default ComplaintAddUpdate;
