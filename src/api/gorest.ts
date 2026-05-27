import type { GoRestComment, GoRestPost, GoRestUser, PageSize, PaginatedResponse } from '../types';

const API_BASE_URL = 'https://gorest.co.in/public/v2';

interface FetchListParams {
  page: number;
  perPage: PageSize | 100;
}

const normalizeToken = (token: string): string => {
  const trimmedToken = token.trim();
  return trimmedToken.toLowerCase().startsWith('bearer ')
    ? trimmedToken.slice('bearer '.length).trim()
    : trimmedToken;
};

const createHeaders = (token: string): HeadersInit => ({
  Accept: 'application/json',
  Authorization: `Bearer ${normalizeToken(token)}`,
});

const getErrorMessage = async (response: Response): Promise<string> => {
  try {
    const payload = await response.json();

    if (Array.isArray(payload)) {
      return payload
        .map((error) => {
          if (typeof error === 'object' && error !== null) {
            return Object.values(error).join(' ');
          }
          return String(error);
        })
        .join('; ');
    }

    if (payload && typeof payload === 'object') {
      const typedPayload = payload as Record<string, unknown>;
      return String(typedPayload.message ?? typedPayload.error ?? response.statusText);
    }
  } catch {
    // GoREST sometimes returns an empty body for error responses.
  }

  return response.statusText || 'Ошибка при запросе к API';
};

const request = async <T>(path: string, token: string): Promise<{ data: T; headers: Headers }> => {
  if (!token.trim()) {
    throw new Error('Введите access token');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: createHeaders(token),
  });

  if (!response.ok) {
    const message = await getErrorMessage(response);
    throw new Error(`GoREST ${response.status}: ${message}`);
  }

  return {
    data: (await response.json()) as T,
    headers: response.headers,
  };
};

const readNumberHeader = (headers: Headers, name: string, fallback: number): number => {
  const value = Number(headers.get(name));
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

export const fetchList = async <T>(
  resource: string,
  params: FetchListParams,
  token: string,
): Promise<PaginatedResponse<T>> => {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    per_page: String(params.perPage),
  });

  const { data, headers } = await request<T[]>(`${resource}?${searchParams.toString()}`, token);

  const total = readNumberHeader(headers, 'x-pagination-total', data.length);
  const totalPages = readNumberHeader(headers, 'x-pagination-pages', Math.max(1, Math.ceil(total / params.perPage)));
  const page = readNumberHeader(headers, 'x-pagination-page', params.page);
  const limit = readNumberHeader(headers, 'x-pagination-limit', params.perPage);

  return {
    data,
    meta: {
      page,
      perPage: limit,
      total,
      totalPages,
    },
  };
};

export const fetchUsers = (page: number, perPage: PageSize, token: string) =>
  fetchList<GoRestUser>('/users', { page, perPage }, token);

export const fetchPosts = (page: number, perPage: PageSize, token: string) =>
  fetchList<GoRestPost>('/posts', { page, perPage }, token);

export const fetchUserById = async (id: number, token: string) => {
  const { data } = await request<GoRestUser>(`/users/${id}`, token);
  return data;
};

export const fetchPostById = async (id: number, token: string) => {
  const { data } = await request<GoRestPost>(`/posts/${id}`, token);
  return data;
};

export const fetchAllPostComments = async (postId: number, token: string): Promise<GoRestComment[]> => {
  const comments: GoRestComment[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const response = await fetchList<GoRestComment>(`/posts/${postId}/comments`, { page, perPage: 100 }, token);
    comments.push(...response.data);
    totalPages = response.meta.totalPages;
    page += 1;
  } while (page <= totalPages);

  return comments;
};
