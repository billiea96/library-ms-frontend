import { getAuthHeaders } from "@/lib/utils";
import { ApiResponse, ApiResponsePagination, Member } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export const getMembers = async (): Promise<ApiResponse<Member[]>> => {
  const response = await fetch(`${API_URL}/members`, {
    headers: { ...getAuthHeaders() },
  });
  return response.json();
};

export const getMemberswithPagination = async (
  page = 1,
  limit = 10
): Promise<ApiResponsePagination<Member[]>> => {
  const res = await fetch(
    `${API_URL}/members/paginate?page=${page}&limit=${limit}`,
    {
      headers: {
        ...getAuthHeaders(),
      },
    }
  );
  return res.json();
};

export const createMember = async (member: {
  name: string;
  email: string;
  membershipDate: string | Date;
}) => {
  const response = await fetch(`${API_URL}/members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(member),
  });
  return response.json();
};

export const getMemberById = async (
  id: string
): Promise<ApiResponse<Member>> => {
  const response = await fetch(`${API_URL}/members/${id}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.json();
};

export const updateMember = async (
  id: string,
  member: {
    name?: string;
    email?: string;
    membershipDate?: string | Date;
  }
) => {
  const response = await fetch(`${API_URL}/members/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(member),
  });
  return response.json();
};

export const deleteMember = async (id: number) => {
  const response = await fetch(`${API_URL}/members/${id}`, {
    method: "DELETE",
    headers: {
      ...getAuthHeaders(),
    },
  });
  return response.json();
};
