import type { Id, Operation } from "@orders/shared";

export interface IDelivery {
  listCafeZones: Operation<Id, unknown[]>;
  resolveZoneAndPrice: Operation<unknown, unknown>;
}
