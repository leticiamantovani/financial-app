"use client";
import React, { useState } from "react";
import { UpsertTransactionDialog } from "./upsert-transaction-dialog";
import { Button } from "./ui/button";
import { PlusIcon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface AddTransactionButtonProps {
  userCanAddTransaction?: boolean;
}

const AddTransactionButton = ({
  userCanAddTransaction,
}: AddTransactionButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          {/* span focável: botão desabilitado não dispara o tooltip */}
          <TooltipTrigger asChild>
            <span
              tabIndex={userCanAddTransaction ? undefined : 0}
              className="inline-flex"
            >
              <Button
                onClick={() => setDialogIsOpen(true)}
                disabled={!userCanAddTransaction}
              >
                <PlusIcon aria-hidden />
                Nova transação
              </Button>
            </span>
          </TooltipTrigger>
          {!userCanAddTransaction && (
            <TooltipContent>
              Limite de 10 transações do plano Básico atingido este mês
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>

      <UpsertTransactionDialog
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
      />
    </>
  );
};

export default AddTransactionButton;
