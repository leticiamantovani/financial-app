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
    by AI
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
  const periodLabel = format(new Date(year, month - 1, 1), "MMMM yyyy");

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
          Monthly report <AiMark className="text-muted-foreground" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[640px]">
        {hasPremiumPlan ? (
          <>
            <DialogHeader>
              <p className="text-caption text-muted-foreground">
                {periodLabel} report
              </p>
              <DialogTitle>Your month, in a few paragraphs</DialogTitle>
              <DialogDescription>
                A summary written from your {periodLabel} transactions.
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
                    Writing{" "}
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
                    No report for this month yet. Generate one to read, in a few
                    paragraphs, what your numbers say.
                  </p>
                )}
              </div>
            </ScrollArea>

            <p className="border-t border-rule pt-3 text-caption text-muted-foreground">
              Written <AiMark className="text-sm text-foreground" />, based on
              your transactions. Your statement figures are the source of truth;
              the analysis can be wrong.
            </p>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Close</Button>
              </DialogClose>
              <Button
                onClick={handleGenerateReportClick}
                disabled={reportIsLoading}
              >
                {report ? "Regenerate" : "Generate report"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <p className="text-caption text-muted-foreground">Premium plan</p>
              <DialogTitle>Monthly report</DialogTitle>
              <DialogDescription>
                On Premium, AI reads your {periodLabel} transactions and writes
                a short summary of the month. The Basic plan doesn’t include the
                report.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Not now</Button>
              </DialogClose>
              <Button asChild>
                <Link href="/subscription">See plans</Link>
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AiReportButton;
