import UserTable from "./components/UserTable/UserTable";
import { useMemo, useState } from "react";
import { useUsers } from "./hooks/useUsers";
import CountryFilter from "./components/Filters/CountryFilter/CountryFilter";
import DateFilter from "./components/Filters/DateFilter/DateFilter";
import CustomButton from "./components/CustomButton/CustomButton";
import CustomInput from "./components/Filters/CustomInput/CustomInput";
import styles from "./app.module.scss";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState<string[]>([]);
  const [registeredFrom, setRegisteredFrom] = useState("");
  const [registeredTo, setRegisteredTo] = useState("");
  const { users, loading, error, loadMore, refetch, hasMore, setHasMore } =
    useUsers(20);

  const resetFilters = () => {
    setName("");
    setEmail("");
    setCountry([]);
    setRegisteredFrom("");
    setRegisteredTo("");
  };

  const currentFilters = useMemo(
    () => ({
      name: name || undefined,
      email: email || undefined,
      country: country.length ? country : undefined,
      registeredFrom: registeredFrom || undefined,
      registeredTo: registeredTo || undefined,
    }),
    [name, email, country, registeredFrom, registeredTo]
  );

  const handleApplyFilters = () => {
    refetch({ offset: 0, limit: 20, ...currentFilters });
    setHasMore(true);
  };

  const handleResetFilters = () => {
    resetFilters();
    refetch({
      name: undefined,
      email: undefined,
      country: undefined,
      registeredFrom: undefined,
      registeredTo: undefined,
    });
    setHasMore(true);
  };

  if (error) return <p>Ошибка: {error.message}</p>;

  return (
    <div>
      <div className={styles.inputWrapper}>
        <CustomInput value={name} onChange={setName} placeholder="Имя" />
        <CustomInput value={email} onChange={setEmail} placeholder="По email" />
        <CountryFilter value={country} onChange={setCountry} />
        <DateFilter value={registeredFrom} onChange={setRegisteredFrom} />
        <DateFilter value={registeredTo} onChange={setRegisteredTo} />
      </div>

      <div className={styles.btnWrapper}>
        <CustomButton onClick={handleApplyFilters}>
          Применить фильтр
        </CustomButton>
        <CustomButton variant="secondary" onClick={handleResetFilters}>
          Сбросить фильтры
        </CustomButton>
      </div>
      <UserTable
        users={users}
        loading={loading}
        hasMore={hasMore}
        loadMore={loadMore}
        currentFilters={currentFilters}
      />
    </div>
  );
}

export default App;
