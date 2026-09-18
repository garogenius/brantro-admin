import { MenuItemType } from "@/types/menu";

export const DEFAULT_MENU_ITEMS: MenuItemType[] = [
  {
    key: "general",
    label: "GENERAL",
    isTitle: true,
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
