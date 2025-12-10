import { Outlet } from "react-router";
import AppDashHeader from "../AppDashHeader/AppDashHeader";
import AppDashHeaderPositioner from "../AppDashHeader/AppDashHeaderPositioner";
import styles from "./mainLayout.module.css";

export default function MainLayout() {
  return (
    <div className={"container"}>
      <div className={styles.root}>
        <aside className={styles.sidebar}></aside>
        <div className={styles.stack}>
          <AppDashHeaderPositioner>
            <AppDashHeader />
          </AppDashHeaderPositioner>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
