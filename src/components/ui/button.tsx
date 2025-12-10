import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./button.module.css";

const buttonCva = cva(styles.base, {
  variants: {
    size: {
      small: styles.small,
      large: styles.large,
    },
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
    },
  },
});

type ButtonVariants = VariantProps<typeof buttonCva>;

type ButtonBaseProps = ComponentPropsWithoutRef<"button"> & ButtonVariants;

export default function Button({
  className = "",
  variant = "primary",
  size = "small",
  ...props
}: ButtonBaseProps) {
  return (
    <button
      className={buttonCva({ className, variant, size })}
      {...props}
    ></button>
  );
}
