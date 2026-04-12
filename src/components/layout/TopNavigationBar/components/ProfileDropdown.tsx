"use client";
import React from "react";

import { getRandomAvatar } from "@/utils/avatar";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { logoutUser } from "@/utils/logout";
import Image from "next/image";
import Link from "next/link";
import { useAuthStore } from "@/store/auth.store";
import { formatUrl } from "@/types/utils";
import {
  Dropdown,
  DropdownHeader,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
} from "react-bootstrap";

const ProfileDropdown = () => {
  const [mounted, setMounted] = React.useState(false);
  const user = useAuthStore((s) => s.user);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const avatar = React.useMemo(() => {
    if (!mounted || !user) return getRandomAvatar("Gaston");
    return user.avatarUrl
      ? formatUrl(user.avatarUrl)
      : getRandomAvatar(user.name || "Gaston");
  }, [user, mounted]);

  const displayName = React.useMemo(() => {
    if (!mounted || !user) return "User";

    const additional = user.additionalInfo || {};
    const displayName =
      additional?.businessName ||
      additional?.displayName ||
      additional?.stageName ||
      user.name;

    return displayName?.split(" ")[0] || "User";
  }, [user, mounted]);

  return (
    <Dropdown className="topbar-item">
      <DropdownToggle
        as={"a"}
        type="button"
        className="topbar-button content-none"
        id="page-header-user-dropdown "
        data-bs-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
      >
        <span className="d-flex align-items-center">
          <Image
            className="rounded-circle"
            width={32}
            height={32}
            src={avatar}
            alt="avatar-3"
            style={{ objectFit: "cover" }}
          />
        </span>
      </DropdownToggle>
      <DropdownMenu className="dropdown-menu-end">
        <DropdownHeader as={"h6"} className="dropdown-header text-capitalize">
          Welcome {displayName}!
        </DropdownHeader>

        <DropdownItem as={Link} href="/profile">
          <IconifyIcon
            icon="bx:user-circle"
            className="text-muted fs-18 align-middle me-1"
          />
          <span className="align-middle">Profile</span>
        </DropdownItem>
        <DropdownItem as={Link} href="/apps/chat">
          <IconifyIcon
            icon="bx:message-dots"
            className="text-muted fs-18 align-middle me-1"
          />
          <span className="align-middle">Messages</span>
        </DropdownItem>
        <DropdownItem as={Link} href="/pages/pricing">
          <IconifyIcon
            icon="bx:wallet"
            className="text-muted fs-18 align-middle me-1"
          />
          <span className="align-middle">Pricing</span>
        </DropdownItem>
        <DropdownItem as={Link} href="/support/faqs">
          <IconifyIcon
            icon="bx:help-circle"
            className="text-muted fs-18 align-middle me-1"
          />
          <span className="align-middle">Help</span>
        </DropdownItem>
        <DropdownItem as={Link} href="/auth/lock-screen">
          <IconifyIcon
            icon="bx:lock"
            className="text-muted fs-18 align-middle me-1"
          />
          <span className="align-middle">Lock screen</span>
        </DropdownItem>
        <div className="dropdown-divider my-1" />
        <DropdownItem
          as={Link}
          className=" text-danger"
          href="/auth/sign-in"
          onClick={() => logoutUser()}
        >
          <IconifyIcon icon="bx:log-out" className="fs-18 align-middle me-1" />
          <span className="align-middle">Logout</span>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
};

export default ProfileDropdown;
