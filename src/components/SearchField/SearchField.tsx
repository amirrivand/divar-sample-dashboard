import SearchIcon from "@/assets/icons/search";
import XIcon from "@/assets/icons/x";
import { useEffect, useRef } from "react";
import styles from "./searchField.module.css";

interface SearchFieldProps {
  placeholder?: string;
  value?: string;
  onSearch?: (searchTerm: string) => void;
}

export default function SearchField({
  placeholder = "جستجو",
  value = "",
  onSearch,
}: SearchFieldProps) {
  const timeoutRef = useRef<NodeJS.Timeout>(null);

  useEffect(() => {
    const debounced = timeoutRef.current;

    return () => {
      if (debounced) clearTimeout(debounced);
    };
  }, []);

  return (
    <div className={styles.root}>
      <span className={styles.icon}>
        <SearchIcon />
      </span>
      <input
        className={styles.input}
        type="text"
        placeholder={placeholder}
        defaultValue={value}
        onChange={(e) => {
          if (e.target.value.length === 0) {
            return onSearch?.("");
          }

          if (timeoutRef.current) clearTimeout(timeoutRef.current);

          timeoutRef.current = setTimeout(() => {
            onSearch?.(e.target.value);
          }, 808);
        }}
      />
      {value.length > 0 && (
        <span
          className={`${styles.icon} ${styles.end} ${styles.clear}`}
          role="button"
          onClick={() => onSearch?.("")}
        >
          <XIcon />
        </span>
      )}
    </div>
  );
}
