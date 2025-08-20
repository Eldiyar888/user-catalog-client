import styles from "./CustomButton.module.scss";

type ButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
};

const CustomButton: React.FC<ButtonProps> = ({
  onClick,
  children,
  variant = "primary",
  disabled,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${styles[variant]}`}
    >
      {children}
    </button>
  );
};

export default CustomButton;
