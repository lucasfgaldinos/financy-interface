import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/Popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/Select";

type MonthSelectorProps = {
  month: number;
  year: number;
  setMonth: React.Dispatch<React.SetStateAction<number>>;
  setYear: React.Dispatch<React.SetStateAction<number>>;
  years: number[];
};

const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export function MonthSelector({
  month,
  year,
  setMonth,
  setYear,
  years,
}: MonthSelectorProps) {
  const [open, setOpen] = useState(false);

  function changeMonth(direction: number) {
    const date = new Date(year, month - 1 + direction, 1);

    setMonth(date.getMonth() + 1);
    setYear(date.getFullYear());
  }

  function goToCurrentMonth() {
    const now = new Date();

    setMonth(now.getMonth() + 1);
    setYear(now.getFullYear());
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="flex h-10 items-center gap-2 rounded-md border bg-background px-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent">
        <CalendarDays className="size-4 text-muted-foreground" />

        <span>
          {months[month - 1]} de {year}
        </span>
      </PopoverTrigger>

      <PopoverContent className="w-72.5 p-3" align="end">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            className="flex size-8 shrink-0 items-center justify-center rounded-md hover:bg-accent"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex flex-1 items-center gap-2">
            {/* Mês: 01 até 12 */}
            <Select
              value={String(month)}
              onValueChange={(value) => setMonth(Number(value))}
            >
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {months.map((name, index) => {
                  const monthNumber = index + 1;

                  return (
                    <SelectItem key={monthNumber} value={String(monthNumber)}>
                      {String(monthNumber).padStart(2, "0")} - {name}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>

            {/* Ano */}
            <Select
              value={String(year)}
              onValueChange={(value) => setYear(Number(value))}
            >
              <SelectTrigger className="w-25">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {years.map((itemYear) => (
                  <SelectItem key={itemYear} value={String(itemYear)}>
                    {itemYear}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            className="flex size-8 shrink-0 items-center justify-center rounded-md hover:bg-accent"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="mt-3 border-t pt-3">
          <button
            type="button"
            onClick={goToCurrentMonth}
            className="w-full rounded-md px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent"
          >
            Ir para o mês atual
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
