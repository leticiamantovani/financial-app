import SectionHeading from "@/app/_components/section-heading";
import {
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_PAYMENT_METHOD_LABELS,
} from "@/app/_constants/transactions";
import {
  FlowAmount,
  FlowChip,
} from "@/app/transactions/_components/type-badge";
import { Transaction } from "@prisma/client";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Link from "next/link";

interface LastTransactionsProps {
  lastTransactions: Transaction[];
}
const LastTransactions = ({ lastTransactions }: LastTransactionsProps) => {
  return (
    <section aria-labelledby="recentes">
      <SectionHeading
        id="recentes"
        title="Últimas transações"
        aside={
          <Link
            href="/transactions"
            className="text-foreground underline decoration-input underline-offset-4 transition-colors duration-quick hover:decoration-foreground"
          >
            Ver todas
          </Link>
        }
      />

      {lastTransactions.length > 0 ? (
        <ol>
          {lastTransactions.map((transaction, index) => {
            const date = new Date(transaction.date);
            return (
              <li
                key={transaction.id}
                className="flex items-center gap-4 border-t border-rule py-3 animate-rise"
                style={{ "--i": index + 1 } as React.CSSProperties}
              >
                <FlowChip type={transaction.type} />
                <div className="min-w-0 flex-1">
                  <p className="truncate">{transaction.name}</p>
                  <p className="truncate text-caption text-muted-foreground">
                    <time dateTime={date.toISOString()} className="figures">
                      {format(date, "dd MMM", { locale: ptBR })}
                    </time>{" "}
                    · {TRANSACTION_CATEGORY_LABELS[transaction.category]} ·{" "}
                    {
                      TRANSACTION_PAYMENT_METHOD_LABELS[
                        transaction.paymentMethod
                      ]
                    }
                  </p>
                </div>
                <FlowAmount
                  type={transaction.type}
                  amount={Number(transaction.amount)}
                  className="font-semibold"
                />
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="border-t border-rule py-5 text-muted-foreground">
          Nenhuma transação neste mês. As que você lançar aparecem aqui, da mais
          recente para a mais antiga.
        </p>
      )}
    </section>
  );
};

export default LastTransactions;
