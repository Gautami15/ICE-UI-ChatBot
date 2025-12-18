import { SupplierPayload } from './supplier-payload';

// types/rawMaterials.ts
export interface RawMaterial {
  materialId: number;
  organizationId: number;
  name: string;
  grade?: string;
  isActive: boolean;
}

export interface RawMaterialResponse {
  materialId: number;
  organizationId: number;
  name: string;
  grade?: string;
  isActive: boolean;
}

export interface RawMaterialFormData {
  organizationId: number;
  name: string;
  grade?: string;
  isActive?: boolean;
}

export interface OrganizationMaterialRequestPayload {
  organizationId: number;
  materialId: number;
  isActive: boolean;
  rate: number;
  supplierIds: number[];
}

export interface OrganizationMaterialLineItem {
  materialId: number;
  organizationId?: number;
  orgMaterialId?: number;
  name: string;
  grade: string;
  orgRate?: number;
  isActive: boolean;
  createdAt?: string;
  suppliers?: SupplierPayload[];
}
