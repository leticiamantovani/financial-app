import { cn } from "../_lib/utils";

interface OdometerProps {
  /** Texto já formatado, ex.: "4.072,64". Dígitos rolam; o resto fica parado. */
  value: string;
  className?: string;
}

const DIGITS = Array.from({ length: 10 }, (_, d) => d);

/** Contador mecânico: cada dígito é uma fita 0–9 que rola até o valor. */
const Odometer = ({ value, className }: OdometerProps) => {
  let digitIndex = 0;

  return (
    <span aria-hidden className={cn("inline-flex figures", className)}>
      {value.split("").map((char, index) => {
        if (!/\d/.test(char)) {
          return <span key={index}>{char}</span>;
        }
        const i = digitIndex++;
        return (
          <span key={index} className="odometer-digit">
            <span
              className="odometer-reel"
              style={{ "--d": Number(char), "--i": i } as React.CSSProperties}
            >
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export default Odometer;
