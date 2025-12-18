export interface OrganizationOperationRequestPayload {
  operationId: number;
  rate: number;
  rateOverride?: boolean;
  contractorName?: string;
  isActive?: boolean;
}
export interface OrgOperationLineItem {
  organizationOperationId?: number;
  operationId: number;
  operationType: string;
  baseOperationRate: number;
  categoryId: number;
  category: string;
  categoryDescription?: string;
  machineTypeId: number;
  machineType: string;
  machineTypeDescription?: string;
  operationDescription?: string;
  operationOrganizationRate?: number;
  operationStatus: boolean;
  organizationContractor?: string;
  organizationId?: number;
  organizationOperationStatus?: boolean;
  rateOverride?: boolean;
}
export interface OrgOperationCategory {
  categoryId: number;
  category: string;
  description?: string;
  machineTypes: Record<number, OrgOperationMachineType>;
}

export interface OrgOperationMachineType {
  machineTypeId: number;
  name: string;
  description?: string;
  operationTypes: Record<number, OrgOperationType>;
}

export interface OrgOperationType {
  operationId: number;
  name: string;
  description?: string;
  rate: number;
  contractorName?: string;
}
