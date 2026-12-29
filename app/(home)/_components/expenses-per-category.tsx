import SectionHeading from "@/app/_components/section-heading";
import { TRANSACTION_CATEGORY_LABELS } from "@/app/_constants/transactions";
import { TotalExpensePerCategory } from "@/app/_data/get-dashboard/types";
import { cn } from "@/app/_lib/utils";
import { formatCurrency } from "@/app/_utils/currency";

// Tons decorativos por posição no ranking (não são cores de fluxo).
const CATEGORY_TINTS = [
  "bg-cat-1/15",
  "bg-cat-2/15",
  "bg-cat-3/15",
  "bg-cat-4/15",
  "bg-cat-5/10",
];

interface ExpensesPerCategoryProps {
  expensesPerCategory: TotalExpensePerCategory[];
}
const ExpensesPerCategory = ({
  expensesPerCategory,
}: ExpensesPerCategoryProps) => {
  const sorted = [...expensesPerCategory].sort(
    (a, b) => b.totalAmount - a.totalAmount,
  );

  return (
    <section aria-labelledby="categorias">
      <SectionHeading id="categorias" title="Gastos por categoria" />

      {sorted.length > 0 ? (
        <ol className="grid grid-cols-2 gap-2.5">
          {sorted.map((category, index) => (
            <li
              key={category.category}
              className={cn(
                "rounded-lg p-4 animate-rise",
                CATEGORY_TINTS[Math.min(index, CATEGORY_TINTS.length - 1)],
                // a última fica inteira quando sobra sozinha na linha
                sorted.length % 2 === 1 &&
                  index === sorted.length - 1 &&
                  "col-span-2",
              )}
              style={{ "--i": index + 1 } as React.CSSProperties}
            >
              <p className="text-sm text-foreground/85">
                {TRANSACTION_CATEGORY_LABELS[category.category]}
                <span className="figures">
                  {" "}
                  · {category.percentageOfTotal}%
                </span>
              </p>
              <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] figures">
                {formatCurrency(category.totalAmount)}
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="border-t border-rule py-5 text-muted-foreground">
          Nenhuma despesa lançada neste mês.
        </p>
      )}
    </section>
  );
};

export default ExpensesPerCategory;
