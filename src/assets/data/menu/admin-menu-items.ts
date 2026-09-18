import { MenuItemType } from "@/types/menu";

export const ADMIN_MENU_ITEMS: MenuItemType[] = [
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
    key: "manage-users",
    label: "Manage Users",
    icon: "solar:users-group-two-rounded-bold-duotone",
    children: [
      {
        key: "users-influencer",
        label: "Influencer",
        url: "/users/influencer",
      },
      {
        key: "users-artist",
        label: "Artist",
        url: "/users/artist",
      },
      {
        key: "users-radio-station",
        label: "Radio Station",
        url: "/users/radio-station",
      },
      {
        key: "users-tv-station",
        label: "TV Station",
        url: "/users/tv-station",
      },
      {
        key: "users-media-house",
        label: "Media House",
        url: "/users/media-house",
      },
      {
        key: "users-advertiser",
        label: "Advertiser",
        url: "/users/advertiser",
      },
      {
        key: "users-host",
        label: "Host",
        url: "/users/host",
      },
      {
        key: "users-producer",
        label: "Producer",
        url: "/users/producer",
      },
      {
        key: "users-talent-manager",
        label: "Talent Manager",
        url: "/users/talent-manager",
      },
      {
        key: "users-ugc-creator",
        label: "UGC Creator",
        url: "/users/ugc-creator",
      },
    ],
  },
  {
    key: "category",
    icon: "solar:clipboard-list-bold-duotone",
    label: "Categories",
    url: "/categories",
  },
  {
    key: "templates-group",
    label: "Templates",
    icon: "solar:t-shirt-bold-duotone",
    children: [
      {
        key: "templates-list",
        label: "Marketplace",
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
        label: "Marketplace",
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
        key: "services-list",
        label: "Marketplace",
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
        key: "billboard-slots",
        label: "All Billboard Ad Slots",
        url: "/ad-slots?type=BILLBOARD",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=BILLBOARD",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-placements",
        label: "Placement",
        url: "/ad-placements?type=BILLBOARD",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-proof",
        label: "Ads Proof",
        url: "/ad-proofs?type=BILLBOARD",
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
        key: "digital-screen-slots",
        label: "All Digital Screen Ad Slots",
        url: "/ad-slots?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-placements",
        label: "Placement",
        url: "/ad-placements?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-proof",
        label: "Ads Proof",
        url: "/ad-proofs?type=SCREEN",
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
        key: "wall-slots",
        label: "All Wall Ad Slots",
        url: "/ad-slots?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-placements",
        label: "Placement",
        url: "/ad-placements?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-proof",
        label: "Ads Proof",
        url: "/ad-proofs?type=WALL",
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
        label: "Add New Vehicle",
        url: "/locations/upload?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-list",
        label: "All Vehicles",
        url: "/locations?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-slots",
        label: "All Vehicle Ad Slots",
        url: "/ad-slots?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-campaigns",
        label: "Campaign Orders",
        url: "/ad-campaigns?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-placements",
        label: "Placement",
        url: "/ad-placements?type=VEHICLE",
        parentKey: "vehicle-group",
      },
      {
        key: "vehicle-proof",
        label: "Ads Proof",
        url: "/ad-proofs?type=VEHICLE",
        parentKey: "vehicle-group",
      },
    ],
  },

  // {
  //   key: "social-accounts",
  //   label: "Social Accounts",
  //   icon: "solar:share-circle-bold-duotone",
  //   url: "/social-accounts",
  // },
  {
    key: "vetting-plans",
    label: "Vetting Plans",
    icon: "solar:clipboard-list-bold-duotone",
    url: "/vetting-plans",
  },
  {
    key: "vetting-requests",
    label: "Vetting Requests",
    icon: "solar:document-bold-duotone",
    url: "/vetting-requests",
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
        key: "wallet-list",
        label: "Wallets",
        url: "/wallet-list",
        parentKey: "wallet-group",
      },
      {
        key: "withdrawals",
        label: "Withdrawal Requests",
        url: "/withdrawals",
        parentKey: "wallet-group",
      },
      {
        key: "withdrawal-accounts",
        label: "Withdrawal Accounts",
        url: "/withdrawal-accounts",
        parentKey: "wallet-group",
      },
    ],
  },
  {
    key: "complaints",
    label: "Complaints",
    icon: "bx:message-dots",
    url: "/complaints",
  },
  {
    key: "faqs-admin",
    label: "FAQs",
    icon: "solar:question-circle-bold-duotone",
    url: "/faqs",
  },
  {
    key: "contacts",
    label: "Contact Messages",
    icon: "solar:mailbox-bold-duotone",
    url: "/contacts",
  },
  {
    key: "announcements",
    label: "Announcements",
    icon: "solar:bell-bing-bold-duotone",
    url: "/announcements",
  },
  {
    key: "kyc",
    label: "KYC",
    icon: "solar:shield-user-bold-duotone",
    url: "/kyc",
  },
  {
    key: "kyc-admin",
    label: "KYC Admin",
    icon: "solar:shield-user-bold-duotone",
    url: "/kyc/admin",
  },
  {
    key: "notifications",
    label: "Notifications",
    icon: "solar:bell-bing-bold-duotone",
    url: "/notifications",
  },
];
