"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardBody, CardHeader, CardTitle, Badge } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { SocialAccountAPI } from "@/lib/api/social-account.api";
import { SocialAccount } from "@/types/social-account.model";
import AddSocialAccountModal from "./AddSocialAccountModal";
import { toast } from "react-toastify";

interface UserSocialAccountsProps {
  userId?: number;
  isMine?: boolean;
  hideTotalFollowers?: boolean;
}

const UserSocialAccounts = ({ userId, isMine, hideTotalFollowers = false }: UserSocialAccountsProps) => {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addingAccount, setAddingAccount] = useState(false);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const response = isMine
        ? await SocialAccountAPI.getMine({ page: 0, size: 10 })
        : userId
          ? await SocialAccountAPI.list({ page: 0, size: 10, userId })
          : null;

      if (response?.success) {
        const payload = response.payload;
        if (Array.isArray(payload)) {
          setAccounts(payload);
        } else if (payload && typeof payload === 'object' && Array.isArray((payload as any).page)) {
          setAccounts((payload as any).page);
        } else {
          setAccounts([]);
        }
      }
    } catch (err) {
      console.error("Failed to fetch social accounts", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, [userId, isMine]);

  const handleAddSocialAccount = async (values: any) => {
    try {
      setAddingAccount(true);
      const res = await SocialAccountAPI.create(values);
      if (res.success) {
        toast.success("Social account added successfully!");
        setShowAddModal(false);
        fetchAccounts();
      } else {
        toast.error(res.message || "Failed to add social account");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setAddingAccount(false);
    }
  };

  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return 'bxl:instagram';
    if (platformLower.includes('facebook')) return 'bxl:facebook';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return 'bxl:twitter';
    if (platformLower.includes('tiktok')) return 'bxl:tiktok';
    if (platformLower.includes('youtube')) return 'bxl:youtube';
    if (platformLower.includes('linkedin')) return 'bxl:linkedin';
    return 'bx:link';
  };

  const getPlatformColor = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return '#E4405F';
    if (platformLower.includes('facebook')) return '#1877F2';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return '#1DA1F2';
    if (platformLower.includes('tiktok')) return '#000000';
    if (platformLower.includes('youtube')) return '#FF0000';
    if (platformLower.includes('linkedin')) return '#0A66C2';
    return '#6c757d';
  };

  const formatFollowers = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toLocaleString();
  };

  const totalFollowers = useMemo(() => {
    return accounts.reduce((sum, account) => sum + (account.followers || 0), 0);
  }, [accounts]);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle as="h4">Social Media Accounts</CardTitle>
        </CardHeader>
        <CardBody className="placeholder-glow">
          <div className="placeholder col-12 mb-2" />
          <div className="placeholder col-10 mb-2" />
          <div className="placeholder col-8" />
        </CardBody>
      </Card>
    );
  }

  if (accounts.length === 0) {
    return (
      <>
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center">
            <CardTitle as="h4" className="mb-0">Social Media Accounts</CardTitle>
            <button
              className="btn btn-sm btn-primary d-flex align-items-center gap-1 text-nowrap"
              style={{ backgroundColor: '#003380', borderColor: '#003380' }}
              onClick={() => setShowAddModal(true)}
            >
              <IconifyIcon icon="bx:plus" /> Add
            </button>
          </CardHeader>
          <CardBody>
            <div className="text-center text-muted py-5">
              <IconifyIcon icon="solar:share-circle-bold-duotone" className="fs-1 mb-2 placeholder-glow" />
              <p className="mb-3">No social accounts linked</p>
              <button
                className="btn btn-outline-primary btn-sm text-nowrap"
                onClick={() => setShowAddModal(true)}
              >
                Link your first account
              </button>
            </div>
          </CardBody>
        </Card>

        <AddSocialAccountModal
          show={showAddModal}
          onHide={() => setShowAddModal(false)}
          userId={userId}
          loading={addingAccount}
          onSubmit={handleAddSocialAccount}
        />
      </>
    );
  }

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <CardTitle as="h4" className="mb-0">Social Media Accounts</CardTitle>
        <div className="d-flex align-items-center gap-2">
          {!hideTotalFollowers && (
            <Badge className="d-flex align-items-center gap-1 px-3 py-2" style={{ backgroundColor: 'rgba(0, 51, 128, 0.1)', color: '#003380' }}>
              <IconifyIcon icon="solar:map-arrow-up-bold-duotone" className="fs-18" />
              <span className="fw-semibold">{formatFollowers(totalFollowers)}</span>
              <span className="text-muted small">Total Followers</span>
            </Badge>
          )}
          <button
            className="btn btn-sm btn-primary d-flex align-items-center gap-1 text-nowrap"

            style={{ backgroundColor: '#003380', borderColor: '#003380' }}
            onClick={() => setShowAddModal(true)}
          >
            <IconifyIcon icon="bx:plus" /> Add Account
          </button>
        </div>
      </CardHeader>
      <CardBody>
        {/* Social Icons Row */}
        <div className="d-flex flex-wrap gap-2 mb-4 pb-3 border-bottom">
          {accounts.map((account) => (
            <a
              key={account.id}
              href={account.profileUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none"
              title={`${account.platform} - ${account.handle}`}
            >
              <div
                className="d-flex align-items-center justify-content-center rounded-circle position-relative"
                style={{
                  width: 48,
                  height: 48,
                  backgroundColor: `${getPlatformColor(account.platform)}15`,
                  border: `2px solid ${getPlatformColor(account.platform)}30`,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.borderColor = getPlatformColor(account.platform);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.borderColor = `${getPlatformColor(account.platform)}30`;
                }}
              >
                <IconifyIcon
                  icon={getPlatformIcon(account.platform)}
                  className="fs-20"
                  style={{ color: getPlatformColor(account.platform) }}
                />
                {account.isPrimary && (
                  <span
                    className="position-absolute top-0 end-0 translate-middle badge rounded-pill"
                    style={{ fontSize: '8px', padding: '2px 4px', backgroundColor: '#003380', color: '#fff' }}
                  >
                    <IconifyIcon icon="bxs:star" />
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>

        {/* Detailed List */}
        <div className="d-flex flex-column gap-3">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="d-flex align-items-center justify-content-between p-3 border rounded bg-light-subtle"
            >
              <div className="d-flex align-items-center gap-3 flex-grow-1">
                <div
                  className="avatar-md d-flex align-items-center justify-content-center rounded-circle"
                  style={{ backgroundColor: `${getPlatformColor(account.platform)}15` }}
                >
                  <IconifyIcon
                    icon={getPlatformIcon(account.platform)}
                    className="fs-24"
                    style={{ color: getPlatformColor(account.platform) }}
                  />
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h6 className="mb-0 fw-semibold">{account.platform}</h6>
                    {account.isPrimary && (
                      <Badge className="text-light" style={{ backgroundColor: '#003380' }}>
                        Primary
                      </Badge>
                    )}
                    {!account.isActive && (
                      <Badge bg="secondary" className="text-light">
                        Inactive
                      </Badge>
                    )}
                  </div>
                  <p className="mb-1 text-muted small">{account.handle}</p>
                  <div className="d-flex align-items-center gap-2">
                    <IconifyIcon icon="solar:users-group-two-rounded-bold-duotone" className="text-primary" />
                    <span className="small fw-medium">{formatFollowers(account.followers)} followers</span>
                  </div>
                </div>
              </div>
              {account.profileUrl && (
                <a
                  href={account.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <IconifyIcon icon="bx:link-external" className="me-1" />
                  Visit
                </a>
              )}
            </div>
          ))}
        </div>
      </CardBody>

      <AddSocialAccountModal
        show={showAddModal}
        onHide={() => setShowAddModal(false)}
        userId={userId}
        loading={addingAccount}
        onSubmit={handleAddSocialAccount}
      />
    </Card >
  );
};

export default UserSocialAccounts;
