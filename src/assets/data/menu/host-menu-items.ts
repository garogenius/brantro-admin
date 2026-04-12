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
        key: "billboard-list",
        label: "Add New Billboard",
        url: "/locations?type=BILLBOARD",
        parentKey: "billboard-group",
      },
      {
        key: "billboard-slots",
        label: "All Billboards",
        url: "/ads-slots?type=BILLBOARD",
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
        key: "digital-screen-list",
        label: "Digital Screens",
        url: "/locations?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-slots",
        label: "Ad Slots",
        url: "/ads-slots?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-campaigns",
        label: "Campaign Order",
        url: "/ad-campaigns?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-placements",
        label: "Placement",
        url: "/ads-placements?type=SCREEN",
        parentKey: "digital-screen-group",
      },
      {
        key: "digital-screen-proof",
        label: "Ads Proof",
        url: "/ads-proofs?type=SCREEN",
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
        key: "wall-list",
        label: "Walls",
        url: "/locations?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-slots",
        label: "Ad Slots",
        url: "/ads-slots?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-campaigns",
        label: "Campaign Order",
        url: "/ad-campaigns?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-placements",
        label: "Placement",
        url: "/ads-placements?type=WALL",
        parentKey: "wall-group",
      },
      {
        key: "wall-proof",
        label: "Ads Proof",
        url: "/ads-proofs?type=WALL",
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
        key: "vehicle-list",
        label: "Add New Vehicle Ad",
        url: "/locations?type=VEHICLE",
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
        label: "Vehicle Campaigns",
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
];
