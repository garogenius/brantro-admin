import { MenuItemType } from "@/types/menu";

export const HOST_MENU_ITEMS: MenuItemType[] = [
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
    key: "billboard-group",
    label: "Billboards",
    icon: "solar:streets-map-point-bold-duotone",
    children: [
      {
        key: "billboard-add",
        label: "Add New Billboard",
        url: "/locations/upload?type=BILLBOARD",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-list",
        label: "All Billboards",
        url: "/locations?type=BILLBOARD",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=BILLBOARD",
        parentKey: "billboard-group",
      },
    ],
  },
  {
    key: "digital-screen-group",
    label: "Digital Screens",
    icon: "solar:videocamera-record-bold-duotone",
    children: [
      {
        key: "digital-screen-add",
        label: "Add New Digital Screen",
        url: "/locations/upload?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-list",
        label: "All Digital Screens",
        url: "/locations?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=SCREEN",
        parentKey: "digital-screen-group",
      },

    ],
  },
  {
    key: "wall-group",
    label: "Advertisement Wall",
    icon: "solar:streets-map-point-bold-duotone",
    children: [
      {
        key: "wall-add",
        label: "Add New Wall",
        url: "/locations/upload?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-list",
        label: "All Walls",
        url: "/locations?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=WALL",
        parentKey: "wall-group",
      },

    ],
  },
  {
    key: "vehicle-group",

    label: "Vehicle Advertising",

    icon: "solar:bus-bold-duotone",
    children: [
      {
        key: "vehicle-add",
        label: "Add New Vehicle Ad",
        url: "/locations/upload?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-list",
        label: "All Vehicle Ads",
        url: "/locations?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=VEHICLE",
        parentKey: "vehicle-group",
      },
    ],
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
