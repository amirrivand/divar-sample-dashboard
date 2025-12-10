import MenuIcon from "@/assets/icons/menu";
import NotificationIcon from "@/assets/icons/notification";
import WalletIcon from "@/assets/icons/wallet";
import clsx from "clsx";
import { lazy, Suspense, useState } from "react";
import Dialog from "../ui/dialog";
import IconButton from "../ui/icon-button";
import styles from "./appDashHeader.module.css";

const WalletView = lazy(() => import("@/dialogs/WalletViewInDialog"));

export default function AppDashHeader() {
  const [walletDialogOpen, setWalletDialogOpen] = useState(false);

  return (
    <header className={clsx(styles.root, styles.layout)}>
      <IconButton className={styles.menuButton}>
        <MenuIcon />
      </IconButton>
      <button className={styles.userInfoButton}>اطلاعات حساب کاربری</button>
      <div className={styles.fluidGap}></div>
      <IconButton onClick={() => setWalletDialogOpen(true)}>
        <WalletIcon />
      </IconButton>
      <Suspense fallback={null}>
        <Dialog
          open={walletDialogOpen}
          onClose={() => setWalletDialogOpen(false)}
        >
          <WalletView />
        </Dialog>
      </Suspense>
      <IconButton>
        <NotificationIcon />
      </IconButton>
    </header>
  );
}
