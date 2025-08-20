import React, { useCallback } from "react";
import styles from "./UserTable.module.scss";
import type { Filters, User } from "../../types/user";

interface UserTableProps {
  users: User[];
  loadMore: (filters: Filters) => void;
  hasMore: boolean;
  loading: boolean;
  currentFilters: Filters;
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  loadMore,
  hasMore,
  loading,
  currentFilters,
}) => {
  const setLoaderRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            loadMore({ ...currentFilters });
          }
        },
        { root: null, rootMargin: "200px", threshold: 0.1 }
      );

      observer.observe(node);

      return () => observer.disconnect();
    },
    [hasMore, loadMore, currentFilters]
  );
  return (
    <>
      <h1>Список пользователей</h1>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Имя</th>
            <th>Email</th>
            <th>Страна</th>
            <th>Дата регистрации</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.country}</td>
              <td>{new Date(user.registeredAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading && <p>Загрузка...</p>}
      <div ref={setLoaderRef} style={{ height: 10 }} />
    </>
  );
};

export default UserTable;
