import type { TransactionType } from "./transactions";

export interface Category {
  id: string;
  name: string;
  color: string;
  type: TransactionType;
  createdAt: string;
  updatedAt: string;
}

export interface CategorySummary {
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  amount: number;
  percentage: number;
}
