import { Button } from "@/app/_components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import Image from "next/image";
import { redirect } from "next/navigation";
import { TransactionType } from "@prisma/client";
import Odometer from "../_components/odometer";
import TransactionTypeBadge, {
  getFlow,
} from "../transactions/_components/type-badge";
import { formatCurrency, splitCurrency } from "../_utils/currency";

// Mês ilustrativo, só decoração tipográfica.
const SAMPLE = [
  { type: TransactionType.DEPOSIT, amount: 7150 },
  { type: TransactionType.EXPENSE, amount: 2513.77 },
  { type: TransactionType.INVESTMENT, amount: 1300 },
];
const sampleBalance = SAMPLE[0].amount - SAMPLE[1].amount - SAMPLE[2].amount;
const sample = splitCurrency(sampleBalance);

const LoginPage = async () => {
  const { userId } = await auth();

  if (userId) {
    redirect("/");
  }

  return (
    <main
      id="conteudo"
      className="grid min-h-screen lg:grid-cols-[minmax(0,6fr),minmax(0,5fr)]"
    >
      <div className="flex flex-col justify-between gap-16 px-4 py-8 md:px-12 lg:py-12">
        <Image
          src="/logo.svg"
          width={140}
          height={32}
          alt="finance.ai"
          priority
        />

        <div>
          <h1 className="max-w-[14ch] display text-display text-balance animate-rise">
            How much is <span className="font-medium">left</span> this month?
          </h1>
          <p
            className="mt-6 max-w-[44ch] text-lead text-muted-foreground text-pretty animate-rise"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Log what comes in, what goes out and what you invest. finance.ai
            closes out the month and shows your balance. On Premium, AI also
            analyzes your spending and writes a monthly report.
          </p>
          <div
            className="mt-10 animate-rise"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <SignInButton>
              <Button size="lg">Sign in or create an account</Button>
            </SignInButton>
          </div>
        </div>

        <p className="text-caption text-muted-foreground">
          Free Basic plan, with up to 10 transactions a month.
        </p>
      </div>

      {/* Composição tipográfica: um mês de exemplo */}
      <div
        aria-hidden
        className="flex items-center px-4 pb-12 md:px-12 lg:py-12"
      >
        <div
          className="panel w-full max-w-md p-8 animate-rise lg:mx-auto"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <p className="text-lead text-muted-foreground">
            Left over in November
          </p>
          <p className="mt-2 flex items-start display text-[4rem] leading-none">
            <span className="mr-1.5 mt-3 text-base font-normal text-muted-foreground">
              R$
            </span>
            <Odometer value={sample.integer} />
            <span className="text-muted-foreground">
              .<Odometer value={sample.cents} />
            </span>
          </p>
          <p className="mt-3 text-muted-foreground">
            out of {formatCurrency(SAMPLE[0].amount)} that came in.
          </p>

          <div className="mt-8 space-y-4 border-t border-rule pt-6">
            {SAMPLE.map((row) => (
              <div key={row.type}>
                <div className="flex items-baseline justify-between">
                  <TransactionTypeBadge type={row.type} variant="plural" />
                  <span className="figures">{formatCurrency(row.amount)}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-sm bg-rule">
                  <div
                    className={`h-full rounded-sm ${getFlow(row.type).fill}`}
                    style={{
                      width: `${(row.amount / SAMPLE[0].amount) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
