import { cn } from "@/app/_lib/utils";
import AquirePlanButton from "./acquire-plan-button";

interface SubscriptionViewProps {
  hasSubscription: boolean;
  currentMonthTransactions: number;
}

const BASIC_LIMIT = 10;

/** Medidor de uso do plano Básico: uma casa por transação do mês. */
const UsageMeter = ({ used }: { used: number }) => {
  const filled = Math.min(used, BASIC_LIMIT);
  const remaining = Math.max(BASIC_LIMIT - used, 0);
  const month = new Date().toLocaleDateString("pt-BR", { month: "long" });

  return (
    <div>
      <p className="text-caption text-muted-foreground">Uso em {month}</p>
      <p className="mt-2 heading text-title">
        <span className="figures">{used}</span>{" "}
        <span className="text-muted-foreground">
          de {BASIC_LIMIT} transações
        </span>
      </p>
      <div
        role="meter"
        aria-label="Transações usadas no mês"
        aria-valuemin={0}
        aria-valuemax={BASIC_LIMIT}
        aria-valuenow={filled}
        aria-valuetext={`${used} de ${BASIC_LIMIT} transações`}
        className="mt-5 grid grid-cols-10 gap-1"
      >
        {Array.from({ length: BASIC_LIMIT }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 rounded-sm bg-rule animate-rise",
              i < filled && "bg-foreground",
            )}
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
      </div>
      <p className="mt-4 text-muted-foreground text-pretty">
        {remaining > 0
          ? `Restam ${remaining} ${remaining === 1 ? "transação" : "transações"} este mês. O contador zera no dia 1º.`
          : "Você chegou ao limite deste mês. Novas transações voltam a entrar no dia 1º, ou na hora, com o Premium."}
      </p>
    </div>
  );
};

const PLANS = [
  { name: "Básico", price: "0", premium: false },
  { name: "Premium", price: "19", premium: true },
];

const SubscriptionView = ({
  hasSubscription,
  currentMonthTransactions,
}: SubscriptionViewProps) => {
  const rows = [
    {
      label: "Transações por mês",
      basic: String(BASIC_LIMIT),
      premium: "Sem limite",
    },
    {
      label: "Relatório do mês por IA",
      basic: null,
      premium: "Incluído",
    },
  ];

  const isCurrent = (premium: boolean) => hasSubscription === premium;
  const columnTint = (premium: boolean) => isCurrent(premium) && "bg-raised";

  return (
    <main id="conteudo" className="mx-auto max-w-6xl px-4 md:px-8">
      <div className="pb-8 pt-6 md:pt-8">
        <p className="text-caption text-muted-foreground animate-rise">
          Assinatura
        </p>
        <h1
          className="mt-3 display text-display animate-rise"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Você está no{" "}
          <span className="font-medium">
            {hasSubscription ? "Premium" : "Básico"}
          </span>
          .
        </h1>
        <p
          className="mt-5 max-w-[48ch] text-lead text-muted-foreground text-pretty animate-rise"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {hasSubscription
            ? "Transações sem limite e uma carta escrita por IA sobre cada mês."
            : "O Básico cobre até 10 transações por mês. O Premium tira o limite e libera a carta mensal escrita por IA."}
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div
          className="panel p-6 sm:p-7 lg:col-span-7 animate-rise"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <table className="w-full table-fixed">
            <caption className="sr-only">Comparação entre os planos</caption>
            <colgroup>
              <col className="w-[38%]" />
              <col className="w-[31%]" />
              <col className="w-[31%]" />
            </colgroup>
            <thead>
              <tr>
                <td />
                {PLANS.map((plan) => (
                  <th
                    key={plan.name}
                    scope="col"
                    className={cn(
                      "rounded-t px-4 pb-5 pt-5 text-left align-bottom font-normal",
                      columnTint(plan.premium),
                    )}
                  >
                    <span className="block text-caption text-muted-foreground">
                      {isCurrent(plan.premium) ? "Seu plano" : " "}
                    </span>
                    <span className="mt-1 block heading text-title">
                      {plan.name}
                    </span>
                    <span className="mt-3 block figures">
                      <span className="display text-title font-light">
                        R$ {plan.price}
                      </span>
                      <span className="text-caption text-muted-foreground">
                        {" "}
                        /mês
                      </span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="border-t border-rule py-4 pr-3 text-left align-top font-normal text-muted-foreground"
                  >
                    {row.label}
                  </th>
                  <td
                    className={cn(
                      "border-t border-rule px-4 py-4 align-top figures",
                      columnTint(false),
                      index === rows.length - 1 && "rounded-b",
                    )}
                  >
                    {row.basic ?? (
                      <>
                        <span aria-hidden className="text-muted-foreground">
                          —
                        </span>
                        <span className="sr-only">Não incluído</span>
                      </>
                    )}
                  </td>
                  <td
                    className={cn(
                      "border-t border-rule px-4 py-4 align-top",
                      columnTint(true),
                      index === rows.length - 1 && "rounded-b",
                    )}
                  >
                    {row.premium}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* fora da tabela: no mobile a coluna de 31% não comporta o botão */}
          <div className="mt-6 sm:ml-[69%] sm:pl-4">
            <AquirePlanButton />
          </div>
        </div>

        <aside
          aria-label="Uso do plano"
          className="panel p-6 sm:p-7 lg:col-span-5 animate-rise"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          {hasSubscription ? (
            <div>
              <p className="text-caption text-muted-foreground">Uso este mês</p>
              <p className="mt-2 heading text-title">
                <span className="figures">{currentMonthTransactions}</span>{" "}
                <span className="text-muted-foreground">
                  transações, sem limite
                </span>
              </p>
            </div>
          ) : (
            <UsageMeter used={currentMonthTransactions} />
          )}
        </aside>
      </div>
    </main>
  );
};

export default SubscriptionView;
