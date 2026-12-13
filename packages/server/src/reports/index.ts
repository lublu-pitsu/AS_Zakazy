import type { Operation } from "@orders/shared";

export interface IReports {
  generate: Operation<unknown, unknown>;
  export: Operation<unknown, Uint8Array>;
}
