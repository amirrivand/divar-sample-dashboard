import styles from "./walletHeader.module.css";

export default function WalletBalance({ balance }: { balance: number }) {
  return (
    <div className={styles.balance}>
      <strong>{balance.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</strong>
      <p>موجودی (تومان)</p>
    </div>
  );
}
