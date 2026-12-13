import {
  Car,
  CircleDollarSign,
  Coffee,
  Ellipsis,
  HeartPulse,
  House,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { MonthSelector } from "../components/MonthSelector";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";

const categories = [
  {
    name: "Moradia",
    value: "R$ 1.200,00",
    percentage: 37,
    color: "bg-blue-500",
    icon: House,
  },
  {
    name: "Alimentação",
    value: "R$ 850,00",
    percentage: 26,
    color: "bg-emerald-500",
    icon: ShoppingCart,
  },
  {
    name: "Transporte",
    value: "R$ 550,00",
    percentage: 17,
    color: "bg-amber-500",
    icon: Car,
  },
  {
    name: "Saúde",
    value: "R$ 350,00",
    percentage: 11,
    color: "bg-violet-500",
    icon: HeartPulse,
  },
  {
    name: "Lazer e outros",
    value: "R$ 300,00",
    percentage: 9,
    color: "bg-pink-500",
    icon: Coffee,
  },
];

const monthlyBalance = [
  { month: "Julho", income: 5200, expense: 3100 },
  { month: "Agosto", income: 6100, expense: 4200 },
  { month: "Setembro", income: 5800, expense: 3600 },
  { month: "Outubro", income: 7200, expense: 4100 },
  { month: "Novembro", income: 6500, expense: 3900 },
  { month: "Dezembro", income: 6500, expense: 3250 },
];

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  variant,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  variant: "balance" | "income" | "expense";
}) {
  const styles = {
    balance: "bg-primary/10 text-primary",
    income: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    expense: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  };

  return (
    <Card className="shadow-none">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>

          <div
            className={`flex size-10 items-center justify-center rounded-xl ${styles[variant]}`}
          >
            <Icon className="size-5" />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-2xl font-bold tracking-tight">{value}</p>

          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

const currentDate = new Date();

const years = Array.from(
  { length: 11 },
  (_, index) => currentDate.getFullYear() - 5 + index,
);

export function Dashboard() {
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [year, setYear] = useState(currentDate.getFullYear());

  useEffect(() => {
    console.log(`Mês: ${month} | Ano: ${year}`);
  }, [month, year]);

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
          value="R$ 8.450,00"
          description="Seu saldo atual"
          icon={Wallet}
          variant="balance"
        />

        <SummaryCard
          title="Entradas do mês"
          value="R$ 6.500,00"
          description="Receitas recebidas"
          icon={TrendingUp}
          variant="income"
        />

        <SummaryCard
          title="Saídas do mês"
          value="R$ 3.250,00"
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

            <button
              type="button"
              className="rounded-md p-2 text-muted-foreground hover:bg-accent"
            >
              <Ellipsis className="size-5" />
            </button>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Placeholder do gráfico */}
            <div className="flex h-52.5 items-center justify-center rounded-xl border border-dashed bg-muted/20">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <CircleDollarSign className="size-9 opacity-40" />
                <span className="text-sm font-medium">Gráfico de despesas</span>
                <span className="text-xs">Distribuição por categoria</span>
              </div>
            </div>

            {/* Legenda das categorias */}
            <div className="space-y-4">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <div key={category.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-muted">
                          <Icon className="size-4 text-muted-foreground" />
                        </div>

                        <span className="text-sm font-medium">
                          {category.name}
                        </span>
                      </div>

                      <span className="text-sm font-medium">
                        {category.value}
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${category.color}`}
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Balanço dos últimos meses */}
        <Card className="shadow-none xl:col-span-3">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Balanço financeiro</CardTitle>

              <CardDescription>
                Entradas e saídas dos últimos 6 meses.
              </CardDescription>
            </div>

            <button
              type="button"
              className="rounded-md p-2 text-muted-foreground hover:bg-accent"
            >
              <Ellipsis className="size-5" />
            </button>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Legenda */}
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-muted-foreground">Entradas</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-rose-500" />
                <span className="text-xs text-muted-foreground">Saídas</span>
              </div>
            </div>

            {/* Placeholder das barras */}
            <div className="space-y-5 py-2">
              {monthlyBalance.map((item) => (
                <div
                  key={item.month}
                  className="grid grid-cols-[75px_1fr] items-center gap-3"
                >
                  <span className="text-sm text-muted-foreground">
                    {item.month}
                  </span>

                  <div className="space-y-2">
                    <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${(item.income / 8000) * 100}%` }}
                      />
                    </div>

                    <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-rose-500"
                        style={{ width: `${(item.expense / 8000) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Rodapé */}
            <div className="flex flex-wrap justify-between gap-3 border-t pt-4">
              <div>
                <p className="text-xs text-muted-foreground">
                  Total de entradas
                </p>
                <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                  R$ 37.300,00
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Total de saídas</p>
                <p className="font-semibold text-rose-600 dark:text-rose-400">
                  R$ 22.150,00
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
