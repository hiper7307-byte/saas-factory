// ir/authIR.ts

export type TenantIR = {
  id: string;
  name: string;
};

export type UserIR = {
  id: string;
  tenantId: string;
  email: string;
  role: string;
};
