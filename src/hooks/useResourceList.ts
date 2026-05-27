import { useEffect, useState } from 'react';
import { fetchPosts, fetchUsers } from '../api/gorest';
import type { GoRestPost, GoRestUser, PageSize, PaginationMeta, ViewMode } from '../types';

interface UseResourceListParams {
  mode: ViewMode;
  page: number;
  perPage: PageSize;
  token: string;
  enabled: boolean;
}

type ResourceItem = GoRestUser | GoRestPost;

interface UseResourceListState {
  data: ResourceItem[];
  meta: PaginationMeta | null;
  isLoading: boolean;
  error: string;
}

export const useResourceList = ({ mode, page, perPage, token, enabled }: UseResourceListParams) => {
  const [state, setState] = useState<UseResourceListState>({
    data: [],
    meta: null,
    isLoading: false,
    error: '',
  });

  useEffect(() => {
    if (!enabled) {
      setState((previousState) => ({ ...previousState, data: [], meta: null, isLoading: false, error: '' }));
      return;
    }

    const abortController = new AbortController();

    const loadData = async () => {
      setState((previousState) => ({ ...previousState, isLoading: true, error: '' }));

      try {
        const response = mode === 'users'
          ? await fetchUsers(page, perPage, token)
          : await fetchPosts(page, perPage, token);

        if (!abortController.signal.aborted) {
          setState({
            data: response.data,
            meta: response.meta,
            isLoading: false,
            error: '',
          });
        }
      } catch (error) {
        if (!abortController.signal.aborted) {
          setState({
            data: [],
            meta: null,
            isLoading: false,
            error: error instanceof Error ? error.message : 'Не удалось загрузить данные',
          });
        }
      }
    };

    void loadData();

    return () => {
      abortController.abort();
    };
  }, [enabled, mode, page, perPage, token]);

  return state;
};
