"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, Pagination } from "@/types";
import { deleteBook, getBookswithPagination } from "@/api/books";
import { Column, DataTable } from "@/components/ui/datatables";
import { Pencil, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchBooks(currentPage);
  }, [currentPage]);

  const fetchBooks = async (page: number = 1) => {
    setLoading(true);
    try {
      const data = await getBookswithPagination(page);
      setBooks(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteBook(id);
      fetchBooks();
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const columns: Column<Book>[] = [
    { key: "id", label: "ID" },
    { key: "title", label: "Title" },
    { key: "author", label: "Author" },
    { key: "isbn", label: "ISBN" },
    {
      key: "available",
      label: "Available",
      render: (value: boolean) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {value ? "Yes" : "No"}
        </span>
      ),
    },
  ];

  return (
    <ProtectedRoute>
      <div className="container mx-auto pb-4 px-4">
        <Card>
          <CardHeader className="flex justify-between items-center mb-4">
            <CardTitle>Books</CardTitle>
            <Link href="/books/create">
              <Button>Add Book</Button>
            </Link>
          </CardHeader>
          <CardContent>
            {/* <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>ISBN</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {books.map((book) => (
                <TableRow key={book.id}>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.isbn}</TableCell>
                  <TableCell>{book.available ? "Yes" : "No"}</TableCell>
                  <TableCell>
                    <Link href={`/books/${book.id}/edit`}>
                      <Button variant="outline" size="sm" className="mr-2">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(book.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table> */}

            {loading ? (
              <div className="text-center py-12">Loading books...</div>
            ) : (
              <DataTable
                data={books}
                columns={columns}
                pagination={pagination}
                onPageChange={handlePageChange}
                actions={(book) => (
                  <>
                    <Link href={`/books/${book.id}/edit`}>
                      <Button variant="outline" size="sm">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(book.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </>
                )}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
