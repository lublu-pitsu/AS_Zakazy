import type { Id, Operation } from "@orders/shared";

export interface INotify {
  enqueue: Operation<unknown, Id>;
  clearPersonalData: Operation<Id, void>;
  deleteMessagesForOrder: Operation<Id, number>;
}
