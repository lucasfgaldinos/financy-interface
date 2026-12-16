import type {
  MonthlyItem,
  Transaction,
  TransactionFilter,
  TransactionSummary,
} from "../types/transactions";
import { api } from "./api";

export const getTransactions = async (
  filter?: Partial<TransactionFilter>,
): Promise<Transaction[]> => {
  const { data } = await api.get<Transaction[]>("/transactions", {
    params: filter,
  });

  return data;
};

export const getTransactionsSummary = async (
  month: number,
  year: number,
): Promise<TransactionSummary> => {
  const { data } = await api.get<TransactionSummary>("/transactions/summary", {
    params: { month, year },
  });

  return data;
};

export const getTransactionsMonthly = async (
  month: number,
  year: number,
  months?: number,
): Promise<MonthlyItem[]> => {
  const { data } = await api.get<{ history: MonthlyItem[] }>(
    "/transactions/historical",
    {
      params: { month, year, months },
    },
  );

  return data.history;
};
