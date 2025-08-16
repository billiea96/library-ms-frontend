import { getAuthHeaders } from "@/lib/utils";
import { ApiResponse, ApiResponsePagination, Borrow } from "@/types";
import qs from "query-string";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

type GetBorrowsQueryParams = {
  returnOnly?: 0 | 1;
};

export const getBorrows = async (
  params?: GetBorrowsQueryParams
): Promise<ApiResponse<Borrow[]>> => {
  const query = params ? qs.stringify(params) : "";
  const response = await fetch(`${API_URL}/borrows?${query}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

export const getBorrowswithPagination = async (params: {
  page: number;
  limit?: number;
  returnOnly?: 0 | 1;
}): Promise<ApiResponsePagination<Borrow[]>> => {
  const { page = 1, limit = 10, returnOnly } = params;

  const query = qs.stringify({ page, limit, returnOnly });
  const res = await fetch(`${API_URL}/borrows/paginate?${query}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return res.json();
};

type BorrowBookPayload = {
  bookId: number | string;
  memberId: number | string;
  borrowDate: string | Date;
};

export const borrowBook = async ({
  bookId,
  memberId,
  borrowDate,
}: BorrowBookPayload): Promise<ApiResponse<Borrow>> => {
  const res = await fetch(`${API_URL}/borrows`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ bookId, memberId, borrowDate }),
  });
  return res.json();
};

export const getBorrowById = async (
  id: string
): Promise<ApiResponse<Borrow>> => {
  const res = await fetch(`${API_URL}/borrows/${id}`);
  return res.json();
};

export const getFinesCalculate = async (): Promise<ApiResponse<Borrow[]>> => {
  const res = await fetch(`${API_URL}/borrows/fines/calculate`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return res.json();
};

export const getFineswithPagination = async (params: {
  page: number;
  limit?: number;
}): Promise<ApiResponsePagination<Borrow[]>> => {
  const { page = 1, limit = 10 } = params;

  const query = qs.stringify({ page, limit });
  const res = await fetch(
    `${API_URL}/borrows/fines/calculate/paginate?${query}`,
    {
      headers: {
        ...getAuthHeaders(),
      },
    }
  );
  return res.json();
};

export const deleteBorrow = async (id: number): Promise<ApiResponse<null>> => {
  const response = await fetch(`${API_URL}/borrows/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

type ReturnBookPayload = {
  returnDate: Date | string;
  fine: number;
};
export const returnBook = async (
  id: number,
  payload: ReturnBookPayload
): Promise<ApiResponse<Borrow>> => {
  const response = await fetch(`${API_URL}/borrows/${id}/return`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return response.json();
};

export const calculateFine = async (payload: {
  returnDate: Date | string;
  dueDate: Date | string;
}): Promise<ApiResponse<{ fine: number; diffDays: number }>> => {
  const res = await fetch(`${API_URL}/borrows/calculate-fine`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return res.json();
};
