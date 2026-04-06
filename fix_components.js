const fs = require('fs');
const path = require('path');

const tsExpectRegex = /\s*\{\/\*\s*@ts-expect-error\s+Async\s+Server\s+Component\s*\*\/\}\s*/g;

// List of target page/layout files
const parentFiles = [
  "src/app/(admin)/products/product-list/page.tsx",
  "src/app/(admin)/purchases/purchase-order/page.tsx",
  "src/app/(admin)/purchases/purchase-returns/page.tsx",
  "src/app/(admin)/seller/seller-details/page.tsx",
  "src/app/(admin)/coupons/coupons-list/page.tsx",
  "src/app/(admin)/invoice/invoice-list/page.tsx",
  "src/app/(admin)/invoice/invoice-details/page.tsx",
  "src/app/(admin)/customer/customer-list/page.tsx",
  "src/app/(admin)/orders/order-detail/page.tsx",
  "src/app/(admin)/orders/orders-list/page.tsx",
  "src/app/(admin)/permissions/page.tsx",
  "src/app/(admin)/layout.tsx",
  "src/app/(admin)/widgets/page.tsx",
  "src/app/(admin)/dashboard/page.tsx",
  "src/app/(admin)/inventory/warehouse/page.tsx",
  "src/app/(admin)/inventory/received-orders/page.tsx"
];

// We will scan parent files and clean the ts-expect-error
for (const file of parentFiles) {
  const p = path.join(__dirname, file);
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf-8');
    if (content.match(tsExpectRegex)) {
      content = content.replace(tsExpectRegex, '\n');
      fs.writeFileSync(p, content);
      console.log(`Cleaned ${file}`);
    }
  }
}

// Now the hard part: transforming the child components to use client + useEffect
// I will need a generalized way to match:
// async function ComponentName() {
//   const data = await getXYZ();
//   return ( ... )
// }
// OR
// const ComponentName = async () => { ... }

const componentsToFix = [
  "src/app/(admin)/products/product-list/Components/ProductList.tsx",
  "src/app/(admin)/purchases/purchase-order/components/PurchaseList.tsx",
  "src/app/(admin)/purchases/purchase-returns/Components/ReturnDataList.tsx",
  "src/app/(admin)/seller/seller-details/components/LatestProduct.tsx",
  "src/app/(admin)/coupons/coupons-list/components/CouponsDataList.tsx",
  "src/app/(admin)/invoice/invoice-list/components/InvoiceList.tsx",
// ProductData is inline in invoice/invoice-details/page.tsx
  "src/app/(admin)/customer/customer-list/components/CustomerDataList.tsx",
  "src/app/(admin)/orders/order-detail/components/ProductDataList.tsx",
  "src/app/(admin)/orders/orders-list/components/OrdersList.tsx",
  "src/app/(admin)/permissions/components/PermissionsList.tsx", 
  "src/components/layout/TopNavigationBar/page.tsx", // TopNavigationBar layout component
  "src/app/(admin)/widgets/components/ProjectSummary.tsx",
  "src/app/(admin)/widgets/components/Tasks.tsx",
  "src/app/(admin)/widgets/components/FriendsRequest.tsx",
  "src/app/(admin)/widgets/components/RecentTransactions.tsx",
  "src/app/(admin)/dashboard/components/Orders.tsx",
  "src/app/(admin)/inventory/warehouse/components/WarehouseList.tsx",
  "src/app/(admin)/inventory/received-orders/components/ReceivedOrderData.tsx"
];

function transformComponent(content) {
  // If already use client, just return
  if (content.includes("'use client'") || content.includes('"use client"')) return content;

  let newContent = `'use client'\nimport { useEffect, useState } from 'react';\n` + content;
  // Replace React imports if we need to
  // Actually, wait, simpler method using regex won't be perfect. Let's do it individually by examining.

}

