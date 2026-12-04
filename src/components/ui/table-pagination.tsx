import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useState } from "react";

const getButtonArray = (totalPages: number) => {
  return Array.from({ length: totalPages }, (_, index) => index + 1);
}

export function TablePagination() {
const [page, setPage] = useState(1);    
    const totalPages = 3; 

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        {
            getButtonArray(totalPages).map((item) => (
              <PaginationItem key={item}>
                <PaginationLink onClick={() => setPage(item)} isActive={page === item}>
                  {item}
                </PaginationLink>
              </PaginationItem>
            ))
        }
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext/>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
