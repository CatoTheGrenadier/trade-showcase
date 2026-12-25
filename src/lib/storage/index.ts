import { LocalDataStore } from "./local-store";
import { IDataStore } from "./types";

const globalForStore = globalThis as unknown as { __tradeStore?: IDataStore };

export const store: IDataStore =
  globalForStore.__tradeStore ?? new LocalDataStore();

if (process.env.NODE_ENV !== "production") {
  globalForStore.__tradeStore = store;
}
