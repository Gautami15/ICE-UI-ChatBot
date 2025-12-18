export type Quote = {
  id: string;
  generalDetail?: GeneralDetail;
  materials: Material[];
  operations: Operation[];
  additionalProcesses: AdditionalProcess[];
  additionalCosts: AdditionalCost | null;
  discount: number | null;
  includeMargins: boolean;
  totals: Totals | null;
  status: QuoteStatusEnum;
  managerReview?: string;
  createdAt?: string;
  createdBy?: string;
};

export type Totals = {
  materialsTotal: { total: number; profit: number };
  operationsTotal: { total: number; profit: number };
  additionalProcessesTotal: { total: number; profit: number };
  additionalCostsTotal: number;
  subTotal: number;
  logisticsAmount: number;
  rejectionAmount: number;
  iccAmount: number;
  totalWithOverheads: number;
  discountAmount: number;
  discountedTotal: number;
  marginAmount: number;
  totalWithMargin: number;
  taxAmount: number;
  totalProfit: number;
  grandTotal: number;
};

export enum QuoteSections {
  GeneralDetail = 'generalDetail',
  Material = 'material',
  Operation = 'operation',
  AdditionalProcess = 'additionalProcess',
  AdditionalCost = 'additionalCost',
  Discounts = 'discounts',
}

export type GeneralDetail = {
  id: number;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  moq: number;
};

export type Material = {
  quoteMaterialId?: number;
  id: number;
  type?: string;
  grade?: string;
  weight: number;
  rate: number;
  blendedRate: number;
  margin: number;
  baseAmount: number;
  totalAmount: number;
  totalProfit: number;
};

export type Operation = {
  quoteOperationId?: number;
  id: number;
  setupCount?: number;
  categoryId?: number;
  machineTypeId?: number;
  operationType?: string;
  materialId?: number;
  cycleTime?: number;
  rate: number;
  blendedRate: number;
  margin: number;
  baseAmount: number;
  totalAmount: number;
  totalProfit: number;
  note?: string;
};

export type AdditionalProcess = {
  quoteOperationId?: number;
  id: number;
  type?: string;
  category?: string;
  rateUnit?: 'kgs' | 'inches';
  rate: number;
  blendedRate: number;
  margin: number;
  baseAmount: number;
  totalAmount: number;
  totalProfit: number;
};

export type AdditionalCost = {
  quoteCostMiscId?: number;
  id: number;
  otherCosts: number;
  logistics: number;
  rejection: number;
  icc: number;
  margin: number;
  tax: 'IGST' | 'CGST + SGST' | null;
  taxPercent: number | null;
};

export type Discount = {
  id: string;
  discount: number;
};

export enum QuoteStatusEnum {
  Draft = 'Draft',
  Created = 'Created',
  Pending_Review = 'Pending_Review',
  Manager_Approved = 'Manager_Approved',
  Manager_Rejected = 'Manager_Rejected',
  Pending_Final_Approval = 'Pending_Final_Approval',
  Approved = 'Approved',
  Rejected = 'Rejected',
  RolledBack = 'RolledBack',
  Inactive = 'Inactive',
}

export function getQuoteStatusEnum(status: string): QuoteStatusEnum {
  return QuoteStatusEnum[status as keyof typeof QuoteStatusEnum];
}
