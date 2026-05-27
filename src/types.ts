import type { ReactNode } from 'react';

export type ViewMode = 'users' | 'posts';

export type PageSize = 10 | 25 | 50;

export interface PaginationMeta {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface GoRestUser {
  id: number;
  name: string;
  email: string;
  gender: string;
  status: string;
}

export interface GoRestPost {
  id: number;
  user_id: number;
  title: string;
  body: string;
}

export interface GoRestComment {
  id: number;
  post_id: number;
  name: string;
  email: string;
  body: string;
}

export interface TableColumn<T> {
  key: string;
  title: string;
  render: (item: T) => ReactNode;
  width?: string;
}
