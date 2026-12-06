import styles from "./Button.module.scss";

type ButtonProps = {
  href?: string;
  primary?: boolean;
  large?: boolean;
  children: React.ReactNode;
};

export default function Button({
  href,
  primary,
  large,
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
    >
      {children}
    </button>
  );
}
