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
    key: "adslots-group",
    label: "Ad Slots",
    icon: "solar:streets-map-point-bold-duotone",
    children: [
      {
        key: "billboard-slots",
        label: "Add New Slot",
        url: "/upload-adslot",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-slots",
        label: "All Slots",
        url: "/ad-slots",
        parentKey: "billboard-group",
      },
    ],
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
];
