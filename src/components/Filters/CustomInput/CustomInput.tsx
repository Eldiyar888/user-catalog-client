import React from "react";
import styles from "./CustomInput.module.scss";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

const CustomInput: React.FC<Props> = ({
  value,
  onChange,
  placeholder = "",
}) => (
  <input
    type="text"
    placeholder={placeholder}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={styles.input}
  />
);

export default CustomInput;
