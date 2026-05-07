import React from "react";
import type { BootstrapVariantType } from '@/types/component-props'
import { Badge } from 'react-bootstrap';

type StockStatusType = {
  variant: BootstrapVariantType
  text: 'Limited' | 'Out of Stock' | 'In Stock'
}

export const getStockStatus = (quantity: number) => {
  let stockStatus: StockStatusType = { variant: 'success', text: 'In Stock' }
  if (quantity < 1) stockStatus = { variant: 'danger', text: 'Out of Stock' }
  else if (quantity < 11) stockStatus = { variant: 'primary', text: 'Limited' }
  return stockStatus
}

export const getRatingVariant = (rating: number) => {
  let ratingVariant: BootstrapVariantType = 'success'
  if (rating > 2 && rating < 4) ratingVariant = 'warning'
  else if (rating < 2) ratingVariant = 'danger'
  return ratingVariant
}

export const formatFileSize = (bytes: number, decimals: number = 2) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}

export const getRatingStatus = (rating: number) => {
  let ratingStatus = 'Excellent'
  if (rating <= 2) ratingStatus = 'Bad'
  else if (rating > 2 && rating <= 3) ratingStatus = 'Good'
  else if (rating > 3 && rating <= 4) ratingStatus = 'Best'
  return ratingStatus
}

export const formatPriceRange = (priceRange?: any) => {
  if (priceRange === null || priceRange === undefined) return "0.0";
  const str = typeof priceRange === 'string' ? priceRange : String(priceRange);
  if (!str.trim()) return "0.0";
  return str.split('-').map(p => {
    const num = Number(p.trim());
    return isNaN(num) ? p.trim() : num.toLocaleString();
  }).join(' - ');
};

export const getStatusBadge = (status?: string) => {
  if (!status) return <Badge bg="secondary" > Unknown </Badge>;

  const statusUpper = status.toUpperCase();

  switch (statusUpper) {
    case "PENDING":
      return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}> Pending </Badge>;
    case "PAID":
    case "COMPLETED":
    case "SUCCESS":
    case "ACTIVE":
    case "SETTLED":
      return <Badge bg="success" > {statusUpper.charAt(0) + statusUpper.slice(1).toLowerCase()} </Badge>;
    case "CANCELLED":
    case "FAILED":
    case "REJECTED":
    case "INACTIVE":
      return <Badge bg="danger" > {statusUpper.charAt(0) + statusUpper.slice(1).toLowerCase()} </Badge>;
    case "PAUSED":
      return <Badge bg="warning" text="dark" > Paused </Badge>;
    case "APPROVED":
    case "SUBMITTED":
      return <Badge bg="success">{statusUpper.charAt(0) + statusUpper.slice(1).toLowerCase().replace(/_/g, ' ')}</Badge>;
    case "IN_REVIEW":
      return <Badge bg="info" text="white">{statusUpper.replace(/_/g, ' ')}</Badge>;
    case "PENDING_PAYMENT":
    case "REQUIRES_UPDATE":
      return <Badge bg="warning" text="dark">{statusUpper.replace(/_/g, ' ')}</Badge>;
    default:
      return <Badge bg="secondary">{statusUpper.replace(/_/g, ' ')}</Badge>;
  }
};
