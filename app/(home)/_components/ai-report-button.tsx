"use client";

import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/_components/ui/dialog";
import { generateAiReport } from "../_actions/generate-ai-report";
import { useState } from "react";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import Markdown from "react-markdown";
import Link from "next/link";
import { cn } from "@/app/_lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface AiReportButtonProps {
  date: string;
  hasPremiumPlan: boolean;
  className?: string;
}

/** Marca de "escrito por IA": as listras onduladas do símbolo da marca
 *  (o ".ai" de finance.ai) + o crédito por extenso. */
const AiMark = ({ className }: { className?: string }) => (
  <span className={cn("inline-flex items-center gap-1 font-normal", className)}>
    <svg
      aria-hidden
      viewBox="0 0 16 12"
      className="h-[0.8em] w-[1.05em] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d="M1 2.5c2.3-1.6 4.7-1.6 7 0s4.7 1.6 7 0" />
      <path d="M1 6c2.3-1.6 4.7-1.6 7 0s4.7 1.6 7 0" />
      <path d="M1 9.5c2.3-1.6 4.7-1.6 7 0s4.7 1.6 7 0" />
    </svg>
    por IA
  </span>
);

const AiReportButton = ({
  date,
  hasPremiumPlan,
  className,
}: AiReportButtonProps) => {
  const [report, setReport] = useState<string | null>(null);
  const [reportIsLoading, setReportIsLoading] = useState(false);

  const [year, month] = date.split("-").map(Number);
  const periodLabel = format(new Date(year, month - 1, 1), "MMMM 'de' yyyy", {
    locale: ptBR,
  });

  const handleGenerateReportClick = async () => {
    try {
      setReportIsLoading(true);
      const aiReport = await generateAiReport({ date });
      setReport(aiReport);
    } catch (error) {
      console.error(error);
    } finally {
      setReportIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className={cn("bg-surface", className)}>
          Relatório do mês
          <AiMark className="text-muted-foreground" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[640px]">
        {hasPremiumPlan ? (
          <>
            <DialogHeader>
              <p className="text-caption text-muted-foreground">
                Relatório de {periodLabel}
              </p>
              <DialogTitle>Uma carta sobre o seu mês</DialogTitle>
              <DialogDescription>
                Um resumo escrito a partir das suas transações de {periodLabel}.
              </DialogDescription>
            </DialogHeader>

            <ScrollArea className="max-h-[50dvh] rounded bg-surface">
              <div
                aria-live="polite"
                aria-busy={reportIsLoading}
                className="px-5 py-5"
              >
                {reportIsLoading ? (
                  <p className="text-lg font-light text-muted-foreground">
                    Escrevendo
                    <span aria-hidden className="animate-caret">
                      ▍
                    </span>
                  </p>
                ) : report ? (
                  <div className="report">
                    <Markdown>{report}</Markdown>
                  </div>
                ) : (
                  <p className="text-lg font-light text-muted-foreground">
                    Ainda não há carta para este mês. Gere uma para ler, em
                    poucos parágrafos, o que os seus números dizem.
                  </p>
                )}
              </div>
            </ScrollArea>

            <p className="border-t border-rule pt-3 text-caption text-muted-foreground">
              Escrito <AiMark className="text-sm text-foreground" />, com base
              nos seus lançamentos. Os valores do extrato são a referência; a
              leitura pode errar.
            </p>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Fechar</Button>
              </DialogClose>
              <Button
                onClick={handleGenerateReportClick}
                disabled={reportIsLoading}
              >
                {report ? "Gerar de novo" : "Gerar relatório"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <p className="text-caption text-muted-foreground">
                Plano Premium
              </p>
              <DialogTitle>Relatório do mês</DialogTitle>
              <DialogDescription>
                No Premium, a IA lê as transações de {periodLabel} e escreve uma
                carta curta sobre o mês. O plano Básico não inclui o relatório.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Agora não</Button>
              </DialogClose>
              <Button asChild>
                <Link href="/subscription">Ver planos</Link>
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AiReportButton;
