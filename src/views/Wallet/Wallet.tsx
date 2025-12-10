import SearchField from "@/components/SearchField/SearchField";
import Tabs from "@/components/ui/tabs";
import WalletHeader from "@/components/wallet/WalletHeader/WalletHeader";
import WalletTransaction, { type WalletTransactionProps } from "@/components/WalletTransaction/WalletTransaction";
import transactionsMockData from "@/mocks/transactions.json" with { type: "json" };
import { useMemo, useState } from "react";
import styles from "./wallet.module.css";

interface WalletViewProps {
  onClose: () => void;
}

export default function WalletView({ onClose }: WalletViewProps) {
  const [activeTab, setActiveTab] = useState<"all" | "received" | "withdraw">(
    "all"
  );
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = useMemo(() => {
    if(activeTab === "all") {
      return transactionsMockData;
    }
    return transactionsMockData.filter((transaction) => transaction.type === activeTab);
  }, [activeTab]);

  const searchedTransactions = useMemo(() => {
    if(searchTerm.length === 0) {
      return filteredTransactions;
    }
    return filteredTransactions.filter((transaction) => {
      if(isNaN(Number(searchTerm))) {
        return transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
      }
      return transaction.amount.toString().startsWith(searchTerm);
    });
  }, [filteredTransactions, searchTerm]);

  return (
    <>
      <WalletHeader onClose={onClose} />
      <div className="container inline">
        <Tabs
          items={[
            { label: "همه", value: "all" },
            { label: "دریافت ها", value: "received" },
            { label: "برداشت ها", value: "withdraw" },
          ]}
          activeTab={activeTab}
          onTabChange={(value) => setActiveTab(value as typeof activeTab)}
        />
        <SearchField
          onSearch={setSearchTerm}
          value={searchTerm}
          placeholder="جستجو در تراکنش ها..."
        />
        <div className={styles.scrollable}>
          {searchedTransactions?.map((transaction, index) => (
            <WalletTransaction
              key={transaction.description + index}
              {...transaction as WalletTransactionProps}
            />
          ))}
        </div>
      </div>
    </>
  );
}
