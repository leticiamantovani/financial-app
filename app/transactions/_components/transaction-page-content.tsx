"use client";

import { useState } from "react";
import { Transaction } from "@prisma/client";
import TransactionCardList from "./transaction-card-list";
import { DataTable } from "@/app/_components/ui/data-table";
import { transactionColumns } from "../_columns";
import AddTransactionButton from "@/app/_components/add-transaction-button";
import { Button } from "@/app/_components/ui/button";

export default function TransactionPageContent({
  transactions,
  tableData,
  userCanAddTransaction,
}: {
  transactions: {
    id: string;
    title: string;
    category: string;
    amount: number;
    paymentMethod: string;
    date: string;
    type: string;
  }[];
  tableData: Transaction[];
  userCanAddTransaction: boolean;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(transactions.length / itemsPerPage);

  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  const paginatedTableData = tableData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const isEmpty = transactions.length === 0;

  return (
    <main id="conteudo" className="mx-auto max-w-6xl px-4 md:px-8">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-6 pb-6 pt-6 md:flex-row md:items-end md:justify-between md:pt-8">
        <div>
          <h1 className="display text-display animate-rise">Transações</h1>
          <p
            className="mt-3 text-lead text-muted-foreground animate-rise"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {isEmpty ? (
              "Nenhuma ainda."
            ) : (
              <>
                <span className="figures">{transactions.length}</span>{" "}
                {transactions.length === 1 ? "registro" : "registros"}, da mais
                recente para a mais antiga.
              </>
            )}
          </p>
        </div>
        <AddTransactionButton userCanAddTransaction={userCanAddTransaction} />
      </div>

      {isEmpty ? (
        <div className="panel p-8">
          <p className="max-w-[48ch] text-lead text-muted-foreground">
            Seu livro ainda está em branco. Lance um depósito, uma despesa ou um
            investimento e ele aparece aqui com data, categoria e valor.
          </p>
        </div>
      ) : (
        <>
          {/* Tabela desktop */}
          <div className="panel hidden px-7 pb-3 pt-4 md:block">
            <DataTable
              columns={transactionColumns}
              data={paginatedTableData}
              caption="Todas as transações"
              emptyMessage="Nenhuma transação nesta página."
            />
          </div>

          {/* Extrato mobile */}
          <TransactionCardList transactions={paginatedTransactions} />
        </>
      )}

      {/* Paginação para todas as telas */}
      {totalPages > 1 && (
        <nav
          aria-label="Paginação"
          className="mt-8 flex items-center justify-between gap-4"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <span aria-hidden>←</span>
            <span className="sr-only sm:not-sr-only">Anterior</span>
          </Button>
          <span className="whitespace-nowrap text-caption figures text-muted-foreground">
            Página {currentPage} de {totalPages}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentPage((p) => (p < totalPages ? p + 1 : p))}
            disabled={currentPage === totalPages}
          >
            <span className="sr-only sm:not-sr-only">Próxima</span>
            <span aria-hidden>→</span>
          </Button>
        </nav>
      )}
    </main>
  );
}
