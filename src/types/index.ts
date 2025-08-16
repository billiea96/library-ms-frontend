export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiResponsePagination<T> extends ApiResponse<T> {
  pagination: Pagination;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface User {
  id: number;
  username: string;
  role: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  available: boolean;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  membershipDate: string;
}

export interface Borrow {
  id: number;
  bookId: number;
  memberId: number;
  borrowDate: string;
  dueDate: string;
  returnDate: string;
  fine: number;
  book?: Book;
  member?: Member;
  daysOverdue?: number;
}

export interface Recommendation {
  book: Book;
  matchCount: number;
  matchPercentage: number;
}
