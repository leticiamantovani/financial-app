"use client";

import { Transaction } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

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
    header: "Date",
    meta: { className: "w-[7.5rem] whitespace-nowrap" },
    cell: ({ row: { original: transaction } }) => {
      const date = new Date(transaction.date);
      return (
        <time
          dateTime={date.toISOString()}
          className="figures text-muted-foreground"
        >
          {format(date, "MMM d, yyyy")}
        </time>
      );
    },
  },
  {
    accessorKey: "name",
    header: "Description",
    cell: ({ row: { original: transaction } }) => (
      <span>{transaction.name}</span>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row: { original: transaction } }) => (
      <TransactionTypeBadge type={transaction.type} />
    ),
  },
  {
    accessorKey: "category",
    header: "Category",
    meta: { className: "text-muted-foreground" },
    cell: ({ row: { original: transaction } }) =>
      TRANSACTION_CATEGORY_LABELS[transaction.category],
  },
  {
    accessorKey: "paymentMethod",
    header: "Payment",
    meta: { className: "text-muted-foreground" },
    cell: ({ row: { original: transaction } }) =>
      TRANSACTION_PAYMENT_METHOD_LABELS[transaction.paymentMethod],
  },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: { className: "text-right" },
    cell: ({ row: { original: transaction } }) => (
      <FlowAmount type={transaction.type} amount={Number(transaction.amount)} />
    ),
  },
  {
    accessorKey: "actions",
    header: () => <span className="sr-only">Actions</span>,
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
