import React from "react";
import styles from "./CountryFilter.module.scss";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
}

const CountryFilter: React.FC<Props> = ({ value, onChange }) => (
  <select
    multiple
    value={value}
    onChange={(e) =>
      onChange(Array.from(e.target.selectedOptions, (option) => option.value))
    }
    className={styles.select}
  >
    <option value="USA">USA</option>
    <option value="Canada">Canada</option>
    <option value="Germany">Germany</option>
    <option value="France">France</option>
  </select>
);

export default CountryFilter;
