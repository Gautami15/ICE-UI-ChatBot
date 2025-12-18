import { Customer } from './customer';

export interface QuoteListItem {
  quoteId: string;
  quoteStatus: string;
  createdAt: string;
  customerEmail: string;
  customerName: string;
  totalAmount: string;
}

export interface QuoteDetail {
  quoteId?: string;
  version?: number;
  organizationId?: string;
  minOrderQty: number;
  margin?: number;
  marginAmount?: number;
  discount?: number;
  discountAmount?: number;
  taxType?: 'IGST' | 'CGST + SGST' | null;
  tax?: number;
  taxAmount?: number;
  totalAmount?: number;
  quoteStatus: string;
  showMargin?: boolean;
  customer: Customer;
  materials?: QuoteMaterialPayload[];
  operations?: QuoteOperationPayload[];
  costMiscellaneous?: QuoteCostMiscellaneousPayload[];
}

export interface QuoteMaterialPayload {
  quoteMaterialId?: number;
  quoteId?: string;
  materialId: number;
  weight: number;
  rate: number;
  blendedRate: number;
  margin: number;
  materialCost: number;
  totalAmount: number;
  totalProfit: number;
}

export interface QuoteOperationPayload {
  quoteOperationId?: number;
  quoteId?: string;
  operationId: number;
  materialId?: number;
  sequence?: number;
  cycleTime?: number;
  rate: number;
  blendedRate: number;
  margin: number;
  operationCost: number;
  totalAmount: number;
  totalProfit: number;
}

export interface QuoteCostMiscellaneousPayload {
  quoteCostMiscId?: number;
  quoteId?: string;
  costMiscId: number;
  cost?: number;
  percent?: number;
}
