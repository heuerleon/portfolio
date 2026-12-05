import styles from "./Button.module.scss";
import type { MouseEventHandler } from "react";

type ButtonProps = {
  href?: string;
  primary?: boolean;
  large?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
};

export default function Button({
  href,
  primary,
  large,
  onClick,
  children,
}: ButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        className={`${styles.btn} ${primary ? styles.btnPrimary : styles.btnAlt} ${large ? styles.btnLarge : ""}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${styles.btn} ${primary ? styles.btnPrimary : styles.btnAlt} ${large ? styles.btnLarge : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
