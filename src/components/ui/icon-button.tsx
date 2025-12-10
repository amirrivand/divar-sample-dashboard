import clsx from "clsx";
import styles from "./icon-button.module.css";
import type { ComponentPropsWithoutRef } from "react";

type IconButtonProps = ComponentPropsWithoutRef<"button">;

export default function IconButton({
  className = "",
  ...props
}: IconButtonProps) {
  return <button className={clsx(styles.base, className)} {...props} />;
}
