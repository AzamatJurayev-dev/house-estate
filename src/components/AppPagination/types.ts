export interface PaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  showOnPageSizeChange?: boolean;
  showQuickJumper?: boolean;
  position?: "left" | "center" | "right" | "between";
}
