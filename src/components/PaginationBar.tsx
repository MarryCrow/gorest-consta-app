import type { PageSize, PaginationMeta } from '../types';
import { createPageItems } from '../utils/pagination';
import { ConstaButton } from './Consta';
import { PageSizeSelect } from './PageSizeSelect';

interface PaginationBarProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: PageSize) => void;
}

export const PaginationBar = ({ meta, onPageChange, onPageSizeChange }: PaginationBarProps) => {
  const pageItems = createPageItems(meta.page, meta.totalPages);
  const isFirstPage = meta.page <= 1;
  const isLastPage = meta.page >= meta.totalPages;

  return (
    <div className="pagination-bar">
      <div className="pagination-summary">
        Всего: <strong>{meta.total}</strong>
      </div>

      <div className="pagination-controls" aria-label="Пагинация">
        <ConstaButton
          label="Предыдущая"
          view="secondary"
          size="s"
          disabled={isFirstPage}
          onClick={() => onPageChange(meta.page - 1)}
        />

        <div className="page-buttons">
          {pageItems.map((pageItem, index) => (
            pageItem === 'ellipsis' ? (
              <span key={`ellipsis-${index}`} className="page-ellipsis">…</span>
            ) : (
              <button
                key={pageItem}
                className={pageItem === meta.page ? 'page-button page-button_active' : 'page-button'}
                type="button"
                aria-current={pageItem === meta.page ? 'page' : undefined}
                onClick={() => onPageChange(pageItem)}
              >
                {pageItem}
              </button>
            )
          ))}
        </div>

        <ConstaButton
          label="Следующая"
          view="secondary"
          size="s"
          disabled={isLastPage}
          onClick={() => onPageChange(meta.page + 1)}
        />
      </div>

      <PageSizeSelect value={meta.perPage as PageSize} onChange={onPageSizeChange} />
    </div>
  );
};
