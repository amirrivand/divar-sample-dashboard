import type { PropsWithChildren } from "react";
import styles from "./appDashHeader.module.css";

export default function AppDashHeaderPositioner({ children }: PropsWithChildren) {
  return <div className={styles.positioner}>{children}</div>;
}
