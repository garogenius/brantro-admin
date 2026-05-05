"use client";

import React, { useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import { SocialAccount } from "@/types/social-account.model";

interface EditSocialAccountModalProps {
  show: boolean;
  account: SocialAccount | null;
  onHide: () => void;
  onUpdate: (id: number, data: any) => void;
  loading: boolean;
}

const EditSocialAccountModal: React.FC<EditSocialAccountModalProps> = ({
  show,
  account,
  onHide,
  onUpdate,
  loading,
}) => {
  const { control, handleSubmit, reset } = useForm<any>({
    defaultValues: {
      followers: 0,
      isPrimary: false,
      isActive: true,
    },
  });

  useEffect(() => {
    if (account) {
      reset({
        followers: account.followers,
        isPrimary: account.isPrimary,
        isActive: account.isActive,
      });
    }
  }, [account, reset]);

  const onSubmit = handleSubmit((values) => {
    if (account) {
      const payload = {
        ...values,
        followers: typeof values.followers === 'string' ? Number(values.followers) : values.followers,
      };
      console.debug('[ui] EditSocialAccountModal onSubmit ->', { accountId: account.id, payload });
      onUpdate(account.id, payload);
    }
  });

  if (!account) return null;

  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Update Social Account</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-2">
            <Col md={12}>
              <div className="mb-2">
                <strong>Platform:</strong> {account.platform}
              </div>
              <div className="mb-2">
                <strong>Handle:</strong> {account.handle}
              </div>
            </Col>

            <Col md={12}>
              <TextFormInput
                control={control}
                name="followers"
                type="number"
                label="Followers"
                placeholder="e.g. 150000"
                required={true}
              />
            </Col>

            <Col md={6}>
              <Controller
                control={control}
                name="isPrimary"
                render={({ field: { onChange, value } }) => (
                  <Form.Check
                    type="switch"
                    id="isPrimary"
                    label="Set as Primary"
                    checked={value}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)}
                  />
                )}
              />
            </Col>

            <Col md={6}>
              <Controller
                control={control}
                name="isActive"
                render={({ field: { onChange, value } }) => (
                  <Form.Check
                    type="switch"
                    id="isActive"
                    label="Active"
                    checked={value}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)}
                  />
                )}
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className={`justify-content-end ${loading ? 'placeholder-glow' : ''}`}>
          <Button variant="light" type="button" onClick={onHide} disabled={loading}>
            {loading ? <span className="placeholder col-2" style={{ height: 20 }} /> : 'Cancel'}
          </Button>
          <Button 
            variant="primary" 
            type="submit" 
            disabled={loading}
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
          >
            {loading ? (
              <span className="placeholder col-3" style={{ height: 20 }} />
            ) : (
              'Update Account'
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EditSocialAccountModal;
