import React from "react";
import styles from "./DateFilter.module.scss";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const DateFilter: React.FC<Props> = ({ value, onChange }) => (
  <input
    type="date"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={styles.date}
  />
);

export default DateFilter;
