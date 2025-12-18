import { ContactPayload } from './contact-payload';

export interface SupplierPayload {
  supplierId?: number;
  name: string;
  gstin?: string;
  address?: string;
  city?: string;
  state?: string;
  pin?: string;
  isActive?: boolean;
  contacts?: ContactPayload[];
  organizationId?: number;
}
