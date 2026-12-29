"use client";

import { Transaction } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import TransactionTypeBadge, { FlowAmount } from "../_components/type-badge";
import {
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_PAYMENT_METHOD_LABELS,
} from "@/app/_constants/transactions";
import EditTransactionButton from "../_components/edit-transaction-button";
import DeleteTransactionButton from "../_components/delete-transaction-button";

export const transactionColumns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "date",
    header: "Data",
    meta: { className: "w-[7.5rem] whitespace-nowrap" },
    cell: ({ row: { original: transaction } }) => {
      const date = new Date(transaction.date);
      return (
        <time
          dateTime={date.toISOString()}
          className="figures text-muted-foreground"
        >
          {format(date, "dd MMM yyyy", { locale: ptBR })}
        </time>
      );
    },
  },
  {
    accessorKey: "name",
    header: "Descrição",
    cell: ({ row: { original: transaction } }) => (
      <span>{transaction.name}</span>
    ),
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row: { original: transaction } }) => (
      <TransactionTypeBadge type={transaction.type} />
    ),
  },
  {
    accessorKey: "category",
    header: "Categoria",
    meta: { className: "text-muted-foreground" },
    cell: ({ row: { original: transaction } }) =>
      TRANSACTION_CATEGORY_LABELS[transaction.category],
  },
  {
    accessorKey: "paymentMethod",
    header: "Pagamento",
    meta: { className: "text-muted-foreground" },
    cell: ({ row: { original: transaction } }) =>
      TRANSACTION_PAYMENT_METHOD_LABELS[transaction.paymentMethod],
  },
  {
    accessorKey: "amount",
    header: "Valor",
    meta: { className: "text-right" },
    cell: ({ row: { original: transaction } }) => (
      <FlowAmount type={transaction.type} amount={Number(transaction.amount)} />
    ),
  },
  {
    accessorKey: "actions",
    header: () => <span className="sr-only">Ações</span>,
    meta: { className: "w-[5.5rem] text-right" },
    cell: ({ row: { original: transaction } }) => {
      return (
        <div className="flex justify-end">
          <EditTransactionButton transaction={transaction} />
          <DeleteTransactionButton
            transactionId={transaction.id}
            transactionName={transaction.name}
          />
        </div>
      );
    },
  },
];
