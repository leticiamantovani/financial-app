"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Pencil, Trash2, MoreHorizontal } from "lucide-react";
import {
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_PAYMENT_METHOD_LABELS,
  TRANSACTION_TYPE_OPTIONS,
} from "@/app/_constants/transactions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/app/_components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/app/_components/ui/alert-dialog";
import { buttonVariants } from "@/app/_components/ui/button";
import { UpsertTransactionDialog } from "@/app/_components/upsert-transaction-dialog";
import { FlowAmount, FlowChip } from "./type-badge";

interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  type: string; // DEPOSIT, EXPENSE ou INVESTMENT
  paymentMethod: string;
}

/** Extrato mobile: uma linha por lançamento, sem cartões. */
export default function TransactionCardList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const [openDialogId, setOpenDialogId] = useState<string | null>(null);
  const [editTransaction, setEditTransaction] = useState<Transaction | null>(
    null,
  );

  return (
    <ol className="panel px-4 py-1 md:hidden">
      {transactions.map((t, index) => {
        const date = new Date(t.date);
        return (
          <li
            key={t.id}
            className="flex items-center gap-3 border-b border-rule py-3.5 last:border-b-0 animate-rise"
            style={{ "--i": index } as React.CSSProperties}
          >
            <FlowChip type={t.type} />
            <div className="min-w-0 flex-1">
              <p className="truncate">{t.title}</p>
              <p className="mt-0.5 truncate text-caption text-muted-foreground">
                <time dateTime={date.toISOString()} className="figures">
                  {format(date, "dd MMM", { locale: ptBR })}
                </time>{" "}
                ·{" "}
                {
                  TRANSACTION_CATEGORY_LABELS[
                    t.category as keyof typeof TRANSACTION_CATEGORY_LABELS
                  ]
                }{" "}
                ·{" "}
                {
                  TRANSACTION_PAYMENT_METHOD_LABELS[
                    t.paymentMethod as keyof typeof TRANSACTION_PAYMENT_METHOD_LABELS
                  ]
                }
              </p>
            </div>

            <div className="flex items-center gap-1">
              <FlowAmount
                type={t.type}
                amount={t.amount}
                className="font-semibold"
              />
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label={`Ações para ${t.title}`}
                  className="-mr-2 inline-flex h-9 w-9 items-center justify-center rounded text-muted-foreground transition-colors duration-quick hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <MoreHorizontal size={18} aria-hidden />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setEditTransaction(t)}>
                    <Pencil aria-hidden />
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setOpenDialogId(t.id)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 aria-hidden />
                    Excluir
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Modal de confirmação */}
            <AlertDialog
              open={openDialogId === t.id}
              onOpenChange={(open) => !open && setOpenDialogId(null)}
            >
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Excluir esta transação?</AlertDialogTitle>
                  <AlertDialogDescription>
                    “{t.title}” sai do extrato e dos totais do mês. Não dá para
                    desfazer.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    className={buttonVariants({ variant: "destructive" })}
                    onClick={() => {
                      console.log("Excluir confirmado", t.id);
                      setOpenDialogId(null);
                    }}
                  >
                    Excluir
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            {editTransaction && (
              <UpsertTransactionDialog
                isOpen={!!editTransaction}
                setIsOpen={() => setEditTransaction(null)}
                transactionId={editTransaction.id}
                defaultValues={{
                  name: editTransaction.title,
                  amount: Number(editTransaction.amount),
                  type: editTransaction.type as (typeof TRANSACTION_TYPE_OPTIONS)[number]["value"],
                  category:
                    editTransaction.category as keyof typeof TRANSACTION_CATEGORY_LABELS,
                  paymentMethod:
                    "CASH" as keyof typeof TRANSACTION_PAYMENT_METHOD_LABELS,
                  date: new Date(editTransaction.date),
                }}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
