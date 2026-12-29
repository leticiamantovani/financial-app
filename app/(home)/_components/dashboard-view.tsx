import { ReactNode } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Transaction } from "@prisma/client";
import type { getDashboard } from "@/app/_data/get-dashboard";
import SummaryCards, { Balance } from "./summary-cards";
import ExpensesPerCategory from "./expenses-per-category";
import LastTransactions from "./last-transactions";

type Dashboard = Awaited<ReturnType<typeof getDashboard>>;

interface DashboardViewProps {
  /** Período no formato yyyy-MM. */
  period: string;
  dashboard: Dashboard;
  userCanAddTransaction: boolean;
  /** Filtros e ações do cabeçalho (TimeSelect, relatório). */
  controls: ReactNode;
}

/** Composição visual do extrato mensal. Sem dados nem efeitos próprios. */
const DashboardView = ({
  period,
  dashboard,
  userCanAddTransaction,
  controls,
}: DashboardViewProps) => {
  const [year, month] = period.split("-").map(Number);
  const monthName = format(new Date(year, month - 1, 1), "MMMM", {
    locale: ptBR,
  });
  const monthTitle = monthName.charAt(0).toUpperCase() + monthName.slice(1);
  const lastTransactions = dashboard.lastTransactions as Transaction[];

  return (
    <main id="conteudo" className="mx-auto max-w-6xl px-4 pb-6 md:px-8">
      <div className="flex flex-col gap-4 pb-6 pt-4 md:flex-row md:items-center md:justify-between">
        <h1 className="heading text-title animate-rise">
          {monthTitle}{" "}
          <span className="font-normal text-muted-foreground">{year}</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2">{controls}</div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr,1fr] lg:gap-5">
        <section aria-label="Saldo do mês" className="panel min-w-0 p-6 sm:p-7">
          <Balance
            monthName={monthName}
            balance={dashboard.balance}
            depositsTotal={dashboard.depositsTotal}
            lastTransactions={lastTransactions}
            userCanAddTransaction={userCanAddTransaction}
          />
        </section>
        <SummaryCards {...dashboard} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:mt-5 lg:grid-cols-[1.2fr,1fr] lg:gap-5">
        <div className="panel min-w-0 p-6 sm:p-7">
          <LastTransactions lastTransactions={lastTransactions} />
        </div>
        <div className="panel min-w-0 self-start p-6 sm:p-7">
          <ExpensesPerCategory
            expensesPerCategory={dashboard.totalExpensePerCategory}
          />
        </div>
      </div>
    </main>
  );
};

export default DashboardView;
