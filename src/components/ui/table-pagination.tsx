import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useState } from "react";

const getButtonArray = (totalPages: number) => {
  return Array.from({ length: totalPages }, (_, index) => index + 1);
};

export function TablePagination() {
  const [page, setPage] = useState(1);

  const totalPages = 3;

  const handlePrevious = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={handlePrevious}
            className={
              page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"
            }
          />
        </PaginationItem>

        {getButtonArray(totalPages).map((item) => (
          <PaginationItem key={item}>
            <PaginationLink
              onClick={() => setPage(item)}
              isActive={page === item}
              className="cursor-pointer text-primary"
            >
              {item}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            onClick={handleNext}
            className={
              page === totalPages
                ? "pointer-events-none opacity-50 "
                : "cursor-pointer"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
