import ChevronLeftIcon from "@/assets/icons/chevron-left";
import ChevronRightIcon from "@/assets/icons/chevron-right";
import styles from "./pagination.module.css";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const getPageNumbers = (totalPages: number, currentPage: number) => {
  const pages = [];
  const showEllipsis = totalPages > 7;

  if (!showEllipsis) {
    // Show all pages if 7 or fewer
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  // Always show first page
  pages.push(1);

  if (currentPage < 3) {
    // Near the start: 1, 2, 3, 4, ..., last
    pages.push(2, 3, "...", totalPages);
  } else if (currentPage >= totalPages - 2) {
    // Near the end: 1, ..., last-3, last-2, last-1, last
    pages.push("...", totalPages - 2, totalPages - 1, totalPages);
  } else {
    // In the middle: 1, ..., current-1, current, current+1, ..., last
    pages.push(
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages
    );
  }

  return pages;
};

export default function Pagination({
  currentPage,
  onPageChange,
  totalPages,
}: PaginationProps) {
  // const [virtualPage, addOptimisticPage] = useOptimistic<number, number>(
  //   1,
  //   (_, newPage) => newPage
  // );

  // useEffect(() => {
  //   onPageChange(virtualPage);
  // }, [onPageChange, virtualPage]);

  const pages = getPageNumbers(totalPages, currentPage);

  return (
    <nav className={styles.root}>
      <button
        className={styles.item}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
      >
        <ChevronRightIcon />
      </button>

      {/* Current Page */}
      {pages?.map((pageNumber) => (
        <button
          key={`page-${pageNumber}`}
          className={styles.item}
          data-active={currentPage === pageNumber}
          onClick={() =>
            typeof pageNumber === "number" && onPageChange(pageNumber)
          }
        >
          {pageNumber}
        </button>
      ))}

      <button
        className={styles.item}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
      >
        <ChevronLeftIcon />
      </button>
    </nav>
  );
}
