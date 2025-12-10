import ArrowRightIcon from "@/assets/icons/arrow-right";
import styles from "./walletHeader.module.css";
import WalletBalance from "./WalletBalance";
import Button from "@/components/ui/button";
import PlusIcon from "@/assets/icons/plus";

interface WalletHeaderProps {
  onClose: () => void;
}

export default function WalletHeader({ onClose }: WalletHeaderProps) {
  return (
    <div className={styles.root}>
      <button className={styles.backButton} onClick={onClose}>
        <ArrowRightIcon />
        کیف پول
      </button>
      <WalletBalance balance={150000000} />
      <Button size={"large"}>
        <PlusIcon />
        افزودن موجودی
      </Button>
    </div>
  );
}
