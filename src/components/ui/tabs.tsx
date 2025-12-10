import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./tabs.module.css";

interface TabsProps {
  items: { label: string; value: string }[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

export default function Tabs({
  items,
  activeTab,
  onTabChange,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div"> & TabsProps) {
  return (
    <div className={clsx(styles.tabs, className)} {...props}>
      {items.map((item) => (
        <button
          data-active={activeTab === item.value}
          onClick={() => onTabChange(item.value)}
          key={item.value}
          className={styles.tabItem}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
