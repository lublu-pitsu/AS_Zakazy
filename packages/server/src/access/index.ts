import type { Id, Operation } from "@orders/shared";

export interface IAccess {
  signIn: Operation<unknown, unknown>;
  checkPermission: Operation<unknown, boolean>;
  manageEmployees: Operation<unknown, unknown>;
}
