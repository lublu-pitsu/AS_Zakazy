import type { Id, Operation } from "@orders/shared";

export interface IOrders {
  create: Operation<unknown, Id>;
  calculateChange: Operation<unknown, unknown>;
  change: Operation<unknown, unknown>;
  list: Operation<unknown, unknown[]>;
  changeStatus: Operation<unknown, unknown>;
  takeForDelivery: Operation<Id, void>;
  markPrepaid: Operation<Id, void>;
  anonymize: Operation<Id, void>;
  deleteByRetention: Operation<void, number>;
}
