import Link from "next/link";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Transaction, TransactionType } from "@prisma/client";
import AddTransactionButton from "@/app/_components/add-transaction-button";
import Odometer from "@/app/_components/odometer";
import { Button } from "@/app/_components/ui/button";
import { TransactionPercentagePerType } from "@/app/_data/get-dashboard/types";
import { cn } from "@/app/_lib/utils";
import { formatCurrency, splitCurrency } from "@/app/_utils/currency";
import { FlowChip, getFlow } from "@/app/transactions/_components/type-badge";

interface BalanceProps {
  monthName: string;
  balance: number;
  depositsTotal: number;
  lastTransactions: Transaction[];
  userCanAddTransaction: boolean;
}

/** Resumo do mês numa frase curta, em pílula. */
const BalancePill = ({
  balance,
  depositsTotal,
}: Pick<BalanceProps, "balance" | "depositsTotal">) => {
  if (!balance && !depositsTotal) {
    return (
      <span className="inline-flex rounded-full bg-raised px-3 py-1.5 text-sm text-muted-foreground">
        Nenhuma movimentação ainda
      </span>
    );
  }
  const positive = balance >= 0;
  const ratio = depositsTotal
    ? Math.round((Math.abs(balance) / depositsTotal) * 100)
    : null;
  const text = positive
    ? `sobrou ${ratio}% do que entrou`
    : ratio === null
      ? "nenhuma entrada neste mês"
      : `saiu ${ratio}% a mais do que entrou`;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium",
        positive
          ? "bg-flow-income/15 text-flow-income"
          : "bg-flow-expense/15 text-flow-expense",
      )}
    >
      <span aria-hidden>{positive ? "▲" : "▼"}</span>
      {text}
    </span>
  );
};

/** Uma barra por lançamento recente, na ordem em que aconteceram. */
const RecentBars = ({ transactions }: { transactions: Transaction[] }) => {
  const chronological = [...transactions].reverse();
  const largest = Math.max(...chronological.map((t) => Number(t.amount)), 1);

  if (chronological.length === 0) {
    return (
      <div className="mt-8 flex h-28 items-end">
        <div className="w-full border-t border-dashed border-input" />
      </div>
    );
  }

  const first = new Date(chronological[0].date);
  const last = new Date(chronological[chronological.length - 1].date);

  return (
    <figure className="mt-8">
      <div aria-hidden className="flex h-28 items-end gap-1.5">
        {chronological.map((t, index) => (
          <div
            key={t.id}
            className={cn(
              "flex-1 rounded-t-sm rounded-b-[2px] animate-grow",
              getFlow(t.type).fill,
            )}
            style={
              {
                height: `${Math.max(6, (Number(t.amount) / largest) * 100)}%`,
                "--i": index + 4,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <figcaption className="mt-2 flex justify-between text-caption text-muted-foreground">
        <span className="figures">
          {format(first, "dd MMM", { locale: ptBR })}
        </span>
        <span>Últimos lançamentos</span>
        <span className="figures">
          {format(last, "dd MMM", { locale: ptBR })}
        </span>
      </figcaption>
    </figure>
  );
};

/** O cartão principal: saldo grande, resumo, lançamentos recentes, ações. */
export const Balance = ({
  monthName,
  balance,
  depositsTotal,
  lastTransactions,
  userCanAddTransaction,
}: BalanceProps) => {
  const { integer, cents } = splitCurrency(balance);

  return (
    <div className="[container-type:inline-size]">
      <h2 className="text-muted-foreground animate-rise">
        Saldo de {monthName}
      </h2>
      <p
        className="mt-2 flex items-start display text-figure animate-rise"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        <span className="sr-only">
          {balance < 0 ? "menos " : ""}
          {formatCurrency(Math.abs(balance))}
        </span>
        <span
          aria-hidden
          className="mr-[0.1em] mt-[0.32em] text-[0.32em] font-medium tracking-normal text-muted-foreground"
        >
          {balance < 0 && "−"}R$
        </span>
        <Odometer value={integer} />
        <span aria-hidden>
          ,<Odometer value={cents} />
        </span>
      </p>
      <div
        className="mt-1 animate-rise"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <BalancePill balance={balance} depositsTotal={depositsTotal} />
      </div>

      <RecentBars transactions={lastTransactions} />

      <div
        className="mt-7 flex flex-wrap gap-2.5 animate-rise"
        style={{ "--i": 3 } as React.CSSProperties}
      >
        <AddTransactionButton userCanAddTransaction={userCanAddTransaction} />
        <Button variant="outline" asChild>
          <Link href="/transactions">Ver transações</Link>
        </Button>
      </div>
    </div>
  );
};

interface SummaryCardsProps {
  depositsTotal: number;
  investmentsTotal: number;
  expensesTotal: number;
  typesPercentage: TransactionPercentagePerType;
}

/** Os três fluxos do mês, um cartão por tipo. */
const SummaryCards = ({
  depositsTotal,
  investmentsTotal,
  expensesTotal,
  typesPercentage,
}: SummaryCardsProps) => {
  const rows = [
    { type: TransactionType.DEPOSIT, amount: depositsTotal || 0 },
    { type: TransactionType.EXPENSE, amount: expensesTotal || 0 },
    { type: TransactionType.INVESTMENT, amount: investmentsTotal || 0 },
  ];

  return (
    <section aria-label="Totais do mês" className="grid min-w-0 gap-3">
      {rows.map((row, index) => {
        const flow = getFlow(row.type);
        return (
          <div
            key={row.type}
            className="panel flex items-center gap-4 px-5 py-5 animate-rise sm:px-6"
            style={{ "--i": index + 1 } as React.CSSProperties}
          >
            <FlowChip type={row.type} />
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground">{flow.plural}</p>
              <p className="display text-stat figures tracking-[-0.02em]">
                {formatCurrency(row.amount)}
              </p>
            </div>
            <p className={cn("figures font-medium", flow.text)}>
              {typesPercentage[row.type]}%
              <span className="sr-only"> do volume do mês</span>
            </p>
          </div>
        );
      })}
    </section>
  );
};

export default SummaryCards;
