import type { Id, Operation } from "@orders/shared";

export interface IMenu {
  listCafes: Operation<void, unknown[]>;
  getCafeMenu: Operation<Id, unknown>;
  validateAndPriceItems: Operation<unknown, unknown>;
  updateMenu: Operation<unknown, void>;
}
