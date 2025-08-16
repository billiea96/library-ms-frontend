import { getAuthHeaders } from "@/lib/utils";
import {
  ApiResponse,
  ApiResponsePagination,
  Book,
  Recommendation,
} from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export const getBooks = async (): Promise<ApiResponse<Book[]>> => {
  const response = await fetch(`${API_URL}/books`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

export const getBookswithPagination = async (
  page = 1,
  limit = 10
): Promise<ApiResponsePagination<Book[]>> => {
  const res = await fetch(
    `${API_URL}/books/paginate?page=${page}&limit=${limit}`,
    {
      headers: {
        ...getAuthHeaders(),
      },
    }
  );
  return res.json();
};

export const getAvailableBooks = async (): Promise<ApiResponse<Book[]>> => {
  const response = await fetch(`${API_URL}/books?availableOnly=1`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

export const getBookById = async (id: string): Promise<ApiResponse<Book>> => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

export const createBook = async (book: {
  title: string;
  author: string;
  isbn: string;
}) => {
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(book),
  });
  return response.json();
};

export const deleteBook = async (id: number) => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

export const updateBook = async (
  id: string,
  book: {
    title?: string;
    author?: string;
    isbn?: string;
    available?: boolean;
  }
) => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(book),
  });
  return response.json();
};

export const getBookRecommendations = async (
  preferences: string[]
): Promise<ApiResponse<Recommendation[]>> => {
  const res = await fetch(`${API_URL}/books/recommendations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ preferences }),
  });
  return res.json();
};
