import { useEffect, useMemo, useState } from 'react';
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
    requestKey: string;
}

export const useResourceList = ({ mode, page, perPage, token, enabled }: UseResourceListParams) => {
    const currentRequestKey = useMemo(
        () => `${mode}:${page}:${perPage}:${token.trim()}`,
        [mode, page, perPage, token],
    );

    const [state, setState] = useState<UseResourceListState>({
        data: [],
        meta: null,
        isLoading: false,
        error: '',
        requestKey: currentRequestKey,
    });

    useEffect(() => {
        if (!enabled) {
            setState({
                data: [],
                meta: null,
                isLoading: false,
                error: '',
                requestKey: currentRequestKey,
            });
            return;
        }

        const abortController = new AbortController();

        const loadData = async () => {
            setState({
                data: [],
                meta: null,
                isLoading: true,
                error: '',
                requestKey: currentRequestKey,
            });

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
                        requestKey: currentRequestKey,
                    });
                }
            } catch (error) {
                if (!abortController.signal.aborted) {
                    setState({
                        data: [],
                        meta: null,
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Не удалось загрузить данные',
                        requestKey: currentRequestKey,
                    });
                }
            }
        };

        void loadData();

        return () => {
            abortController.abort();
        };
    }, [enabled, mode, page, perPage, token, currentRequestKey]);

    const isStale = state.requestKey !== currentRequestKey;

    return {
        data: isStale ? [] : state.data,
        meta: isStale ? null : state.meta,
        isLoading: state.isLoading || isStale,
        error: isStale ? '' : state.error,
    };
};