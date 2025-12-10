import ArrowUpIcon from "@/assets/icons/arrow-up";
import styles from "./walletTransaction.module.css";

export interface WalletTransactionProps {
  type: "received" | "withdraw";
  amount: number;
  date: string;
  description: string;
}

const formatDate = Intl.DateTimeFormat("fa-IR", {
  dateStyle: "short",
  timeStyle: "short",
}).format;

export default function WalletTransaction({
  type,
  amount,
  date,
  description,
}: WalletTransactionProps) {
  return (
    <div className={styles.card}>
      <span>{type === "received" ? <ArrowUpIcon /> : <ArrowUpIcon />}</span>
      <h3 className={styles.description}>{description}</h3>
      <div className={styles.details}>
        <div className={styles.amount} dir="ltr" style={{ display: "flex" }}>
          <span>تومان</span> {"   "} {amount * (type === "received" ? 1 : -1)}
        </div>
        <p className={styles.date}>
          {formatDate(new Date(date)).split(",").reverse().join(" - ")}
        </p>
      </div>
    </div>
  );
}
