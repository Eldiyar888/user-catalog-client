import { useQuery } from "@apollo/client";
import { GET_USERS } from "../api/queries";
import { useState } from "react";
import type { Filters } from "../types/user";

export const useUsers = (limit = 20) => {
  const { data, loading, error, fetchMore, refetch } = useQuery(GET_USERS, {
    variables: { offset: 0, limit },
    notifyOnNetworkStatusChange: true,
  });

  const [hasMore, setHasMore] = useState(true);

  const loadMore = (filters: Filters) => {
    if (loading || !hasMore) return;

    fetchMore({
      variables: { offset: data?.users.length || 0, limit, ...filters },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;

        if (fetchMoreResult.users.length < limit) {
          setHasMore(false);
        }

        return { users: [...prev.users, ...fetchMoreResult.users] };
      },
    });
  };

  return { users: data?.users, loading, error, loadMore, refetch, hasMore, setHasMore };
};
