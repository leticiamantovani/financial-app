import { TransactionType } from "@prisma/client";
import { ArrowRightIcon } from "lucide-react";
import { formatCurrency } from "@/app/_utils/currency";
import { cn } from "@/app/_lib/utils";

/*
 * Mapeamento único tipo de transação → cor de fluxo, sinal e rótulo.
 * As cores de fluxo são exclusivas deste arquivo: nada de botão, link ou
 * foco com elas. Cor nunca aparece sozinha: sempre com sinal e rótulo.
 */
export const TRANSACTION_FLOW = {
  [TransactionType.DEPOSIT]: {
    label: "Depósito",
    plural: "Receitas",
    sign: "+",
    text: "text-flow-income",
    fill: "bg-flow-income",
    tint: "bg-flow-income/15",
  },
  [TransactionType.EXPENSE]: {
    label: "Despesa",
    plural: "Despesas",
    sign: "−",
    text: "text-flow-expense",
    fill: "bg-flow-expense",
    tint: "bg-flow-expense/15",
  },
  [TransactionType.INVESTMENT]: {
    label: "Investimento",
    plural: "Investido",
    sign: "→",
    text: "text-flow-investment",
    fill: "bg-flow-investment",
    tint: "bg-flow-investment/15",
  },
} as const;

export type FlowType = keyof typeof TRANSACTION_FLOW;

export const getFlow = (type: string) =>
  TRANSACTION_FLOW[type as FlowType] ?? TRANSACTION_FLOW.EXPENSE;

interface FlowSignProps {
  type: string;
  className?: string;
}

/** Só o sinal, em caixa fixa para alinhar colunas. Decorativo. */
export const FlowSign = ({ type, className }: FlowSignProps) => {
  const flow = getFlow(type);
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex w-[1.1em] shrink-0 justify-center font-medium",
        flow.text,
        className,
      )}
    >
      {/* a seta vem como ícone para ter o mesmo peso visual de + e − */}
      {type === TransactionType.INVESTMENT ? (
        <ArrowRightIcon
          strokeWidth={1.75}
          className="inline-block h-[0.8em] w-[0.8em] align-[-0.05em]"
        />
      ) : (
        flow.sign
      )}
    </span>
  );
};

interface TransactionTypeBadgeProps {
  type: string;
  /** "plural" usa o rótulo de totalização (Receitas, Despesas, Investido). */
  variant?: "singular" | "plural";
  className?: string;
}

/** Sinal + rótulo na cor do fluxo. */
const TransactionTypeBadge = ({
  type,
  variant = "singular",
  className,
}: TransactionTypeBadgeProps) => {
  const flow = getFlow(type);
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 text-sm font-medium",
        flow.text,
        className,
      )}
    >
      <FlowSign type={type} />
      {variant === "plural" ? flow.plural : flow.label}
    </span>
  );
};

interface FlowChipProps {
  type: string;
  className?: string;
}

/** Quadrado tingido com o sinal do fluxo (decorativo; o rótulo vem ao lado). */
export const FlowChip = ({ type, className }: FlowChipProps) => {
  const flow = getFlow(type);
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-lg",
        flow.tint,
        className,
      )}
    >
      <FlowSign type={type} />
    </span>
  );
};

interface FlowAmountProps {
  type: string;
  amount: number;
  className?: string;
}

/** Valor com sinal e cor do fluxo; o leitor de tela ouve o tipo. */
export const FlowAmount = ({ type, amount, className }: FlowAmountProps) => {
  const flow = getFlow(type);
  return (
    <span className={cn("whitespace-nowrap figures", flow.text, className)}>
      <FlowSign type={type} className="mr-0.5" />
      <span className="sr-only">{flow.label}: </span>
      {formatCurrency(amount)}
    </span>
  );
};

export default TransactionTypeBadge;
