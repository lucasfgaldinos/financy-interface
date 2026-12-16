import { TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { MonthSelector } from "../components/MonthSelector";
import { SummaryCard } from "../components/SummaryCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import {
  getTransactionsMonthly,
  getTransactionsSummary,
} from "../services/transactionService";
import type { MonthlyItem, TransactionSummary } from "../types/transactions";
import { formatCurrency } from "../utils/formatCurrency";

const currentDate = new Date();

const years = Array.from(
  { length: 11 },
  (_, index) => currentDate.getFullYear() - 5 + index,
);

export function Dashboard() {
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [year, setYear] = useState(currentDate.getFullYear());
  const [transactionsSummary, setTransactionsSummary] =
    useState<TransactionSummary | null>(null);
  const [monthlyItemsData, setMonthlyItemsData] = useState<MonthlyItem[]>([]);

  useEffect(() => {
    async function loadTransactions() {
      try {
        const data = await getTransactionsSummary(month, year);

        console.log(data);
        setTransactionsSummary(data);
      } catch (error) {
        console.error("Erro ao buscar transações.", error);
      }
    }

    loadTransactions();
  }, [month, year]);

  useEffect(() => {
    async function loadTransactionsMonthly() {
      try {
        const data = await getTransactionsMonthly(month, year, 4);

        console.log(data);
        setMonthlyItemsData(data);
      } catch (error) {
        console.error("Erro ao buscar histórico de transações.", error);
      }
    }

    loadTransactionsMonthly();
  }, [month, year]);

  const renderCustomizedLabel = ({ percent }: { percent: number }): string => {
    return `${(percent * 100).toFixed(0)}%`;
  };

  const formatTooltipValue = (value: number | string): string => {
    return formatCurrency(typeof value === "number" ? value : 0);
  };

  return (
    <main className="w-full space-y-6 pb-8">
      {/* Cabeçalho */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Visão geral</h1>

          <p className="text-sm text-muted-foreground">
            Acompanhe sua movimentação financeira.
          </p>
        </div>

        <MonthSelector
          month={month}
          year={year}
          setMonth={setMonth}
          setYear={setYear}
          years={years}
        />
      </div>

      {/* Resumo financeiro */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title="Saldo disponível"
          value={formatCurrency(transactionsSummary?.balance || 0)}
          description="Seu saldo atual"
          icon={Wallet}
          variant="balance"
        />

        <SummaryCard
          title="Entradas do mês"
          value={formatCurrency(transactionsSummary?.totalIncomes || 0)}
          description="Receitas recebidas"
          icon={TrendingUp}
          variant="income"
        />

        <SummaryCard
          title="Saídas do mês"
          value={formatCurrency(transactionsSummary?.totalExpenses || 0)}
          description="Despesas realizadas"
          icon={TrendingDown}
          variant="expense"
        />
      </section>

      {/* Área dos gráficos */}
      <section className="grid gap-4 xl:grid-cols-5">
        {/* Gastos por categoria */}
        <Card className="shadow-none xl:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Gastos por categoria</CardTitle>

              <CardDescription>
                Distribuição das despesas do mês.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {transactionsSummary?.expensesByCategory.length ? (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={transactionsSummary.expensesByCategory}
                      cx="50%"
                      cy="50%"
                      dataKey="amount"
                      nameKey="categoryName"
                      labelLine
                      label={renderCustomizedLabel}
                    >
                      {transactionsSummary.expensesByCategory.map((entry) => (
                        <Cell
                          key={entry.categoryId}
                          fill={entry.categoryColor}
                        />
                      ))}
                    </Pie>

                    <Tooltip formatter={formatTooltipValue} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <p className="text-center text-yellow-600">
                  Sem dados para este período.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Balanço dos últimos 6 meses */}
        <Card className="shadow-none xl:col-span-3">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Balanço financeiro</CardTitle>

              <CardDescription>
                Entradas e saídas dos últimos 6 meses.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {monthlyItemsData.length > 0 ? (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyItemsData} margin={{ left: 10 }}>
                    <XAxis
                      dataKey="name"
                      tick={{ style: { textTransform: "capitalize" } }}
                    />
                    <YAxis
                      tickFormatter={formatCurrency}
                      tick={{ style: { fontSize: "10px" } }}
                    />
                    <Tooltip formatter={formatTooltipValue} />
                    <Legend />

                    <Bar dataKey="incomes" name="Entradas" fill="#37E311" />
                    <Bar dataKey="expenses" name="Saídas" fill="#FF1133" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <p className="text-center text-yellow-600">
                  Sem dados para este período.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
