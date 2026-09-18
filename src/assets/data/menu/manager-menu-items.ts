import { MenuItemType } from "@/types/menu";

export const MANAGER_MENU_ITEMS: MenuItemType[] = [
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
    key: "artists-group",
    label: "Artists",
    icon: "solar:users-group-two-rounded-bold-duotone",
    children: [
      {
        key: "artists-add",
        label: "Add New Artist",
        url: "/users/artist/upload",
        parentKey: "artists-group",
      },
      {
        key: "artists-list",
        label: "All Artists",
        url: "/users/artist",
        parentKey: "artists-group",
      },
    ],
  },

  {
    key: "influencers-group",
    label: "Influencers",
    icon: "solar:users-group-rounded-bold-duotone",
    children: [
      {
        key: "influencers-add",
        label: "Add New Influencer",
        url: "/users/influencer/upload",
        parentKey: "influencers-group",
      },
      {
        key: "influencers-list",
        label: "All Influencers",
        url: "/users/influencer",
        parentKey: "influencers-group",
      },
    ],
  },

  {
    key: "ad-slots-group",
    label: "Ad Slots",
    icon: "solar:layers-bold-duotone",
    children: [
      {
        key: "ad-slots-add",
        label: "Create Ad Slot",
        url: "/ad-slots/upload",
        parentKey: "ad-slots-group",
      },
      {
        key: "ad-slots-list",
        label: "All Ad Slots",
        url: "/ad-slots",
        parentKey: "ad-slots-group",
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
