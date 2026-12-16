import { Card, CardContent } from "./ui/Card";

export const SummaryCard = ({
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
}) => {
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
};
