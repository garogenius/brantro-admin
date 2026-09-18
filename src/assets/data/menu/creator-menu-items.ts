import { MenuItemType } from "@/types/menu";

export const CREATOR_MENU_ITEMS: MenuItemType[] = [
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
    key: "templates-group",
    label: "Templates",
    icon: "solar:t-shirt-bold-duotone",
    children: [
      {
        key: "templates-upload",
        label: "Upload New Template",
        url: "/templates/upload",
        parentKey: "templates-group",
      },
      {
        key: "templates-list",
        label: "All Templates",
        url: "/templates",
        parentKey: "templates-group",
      },
      {
        key: "template-orders",
        label: "Orders",
        url: "/template-orders",
        parentKey: "templates-group",
      },
    ],
  },
  {
    key: "creatives-group",
    label: "Creatives",
    icon: "bx:palette",
    children: [
      {
        key: "creatives-list",
        label: "Upload New Creative",
        url: "/creatives/upload",
        parentKey: "creatives-group",
      },
      {
        key: "creatives-list",
        label: "All Creatives",
        url: "/creatives",
        parentKey: "creatives-group",
      },
      {
        key: "creative-orders",
        label: "Orders",
        url: "/creative-orders",
        parentKey: "creatives-group",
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
