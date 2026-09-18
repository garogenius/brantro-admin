import { MenuItemType } from "@/types/menu";

export const PRODUCER_MENU_ITEMS: MenuItemType[] = [
  {
    key: "general",
    label: "GENERAL",
    isTitle: true,
  },
  {
    key: "dashboard",
    label: "Dashboard",
    icon: "solar:widget-5-bold-duotone",
    url: "/dashboard",
  },

  {
    key: "adslots-group",
    label: "Ad Slots (Movies)",
    icon: "solar:clapperboard-play-bold-duotone",
    children: [
      {
        key: "adslots-add",
        label: "Add New Slot",
        url: "/ad-slots/upload",
        parentKey: "adslots-group",
      },
      {
        key: "adslots-list",
        label: "All Slots",
        url: "/ad-slots",
        parentKey: "adslots-group",
      },
    ],
  },
  
  {
    key: "orders-group",
    label: "Orders",
    icon: "solar:cart-large-2-bold-duotone",
    children: [
      {
        key: "ad-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns",
        parentKey: "orders-group",
      },
    ],
  },

  {
    key: "services-group",
    label: "Services",
    icon: "solar:case-round-bold-duotone",
    children: [
      {
        key: "services-upload",
        label: "Add New Service",
        url: "/services/upload",
        parentKey: "services-group",
      },
      {
        key: "services-list",
        label: "All Services",
        url: "/services",
        parentKey: "services-group",
      },
      {
        key: "service-orders",
        label: "Orders",
        url: "/service-orders",
        parentKey: "services-group",
      },
    ],
  },
  {
    key: "faqs-admin",
    label: "FAQs",
    icon: "solar:question-circle-bold-duotone",
    url: "/faqs",
  },
  {
    key: "announcements",
    label: "Announcements",
    icon: "solar:bell-bing-bold-duotone",
    url: "/announcements",
  },
  {
    key: "wallet-group",
    label: "Finance",
    icon: "solar:wallet-money-bold-duotone",
    children: [
      {
        key: "wallet",
        label: "Transactions",
        url: "/wallet",
        parentKey: "wallet-group",
      },
      {
        key: "withdrawal-accounts",
        label: "Withdrawal Accounts",
        url: "/withdrawal-accounts",
        parentKey: "wallet-group",
      },
      {
        key: "withdrawals",
        label: "Withdrawal Requests",
        url: "/withdrawals",
        parentKey: "wallet-group",
      },
    ],
  },
  {
    key: "contacts",
    label: "Contact Messages",
    icon: "solar:mailbox-bold-duotone",
    url: "/contacts",
  },
  {
    key: "notifications",
    label: "Notifications",
    icon: "solar:bell-bing-bold-duotone",
    url: "/notifications",
  },
];
