import PlusIcon from "@/assets/icons/plus";
import Button from "@/components/ui/button";
import styles from "./AddTour.module.css";
import clsx from "clsx";

interface AddTourProps {
  inlineMode?: boolean;
}

export default function AddTour({ inlineMode = false }: AddTourProps) {
  return (
    <Button
      className={clsx(styles.customize, !inlineMode && styles.notInlined)}
    >
      <PlusIcon />
      افزودن تور
    </Button>
  );
}
