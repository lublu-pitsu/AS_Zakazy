import type { Id, Operation } from "@orders/shared";

export interface ICustomers {
  getProfile: Operation<Id, unknown>;
  verifyPassword: Operation<unknown, boolean>;
  getOrderHistory: Operation<Id, unknown[]>;
  withdrawConsent: Operation<Id, void>;
}
