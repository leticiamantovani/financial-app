"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const MONTHS = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

const TimeSelect = () => {
  const { push } = useRouter();
  const searchParams = useSearchParams();

  const monthParam = searchParams.get("month");
  const yearParam = searchParams.get("year");

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.toISOString().slice(5, 7);

  const [selectedYear, setSelectedYear] = useState(
    yearParam ? Number(yearParam) : currentYear,
  );
  const [selectedMonth, setSelectedMonth] = useState(
    monthParam ?? currentMonth,
  );

  // Define intervalo de anos: 2 anos passados até 2 anos futuros
  const yearRange = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  // Atualiza a URL automaticamente quando ano ou mês mudam
  useEffect(() => {
    push(`/?year=${selectedYear}&month=${selectedMonth}`);
  }, [selectedYear, selectedMonth]);

  return (
    <div className="flex gap-2">
      {/* Ano */}
      <Select
        onValueChange={(value) => setSelectedYear(Number(value))}
        defaultValue={String(selectedYear)}
      >
        <SelectTrigger
          aria-label="Year"
          className="w-[96px] border-transparent bg-surface figures hover:bg-accent"
        >
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent>
          {yearRange.map((year) => (
            <SelectItem key={year} value={String(year)}>
              {year}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Mês */}
      <Select
        onValueChange={(value) => setSelectedMonth(value)}
        defaultValue={selectedMonth}
      >
        <SelectTrigger
          aria-label="Month"
          className="w-[148px] border-transparent bg-surface hover:bg-accent"
        >
          <SelectValue placeholder="Month" />
        </SelectTrigger>
        <SelectContent>
          {MONTHS.map((month) => (
            <SelectItem key={month.value} value={month.value}>
              {month.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default TimeSelect;
