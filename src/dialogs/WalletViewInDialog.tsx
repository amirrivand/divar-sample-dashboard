import { useDialog } from "@/components/ui/dialog";
import WalletView from "@/views/Wallet/Wallet";

export default function WalletViewInDialog() {
  const { onClose } = useDialog();

  return <WalletView onClose={onClose} />;
}
