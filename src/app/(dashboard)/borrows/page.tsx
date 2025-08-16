"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import // Table,
// TableBody,
// TableCell,
// TableHead,
// TableHeader,
// TableRow,
"@/components/ui/table";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, Borrow, Member, Pagination } from "@/types";
import {
  deleteBorrow,
  // getBorrows,
  getBorrowswithPagination,
  // getFinesCalculate,
  getFineswithPagination,
  returnBook,
} from "@/api/borrows";
import { format } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReturnDialog } from "./components/return-dialog";
import { Column, DataTable } from "@/components/ui/datatables";
import { Pencil, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function BorrowsPage() {
  const [borrows, setBorrows] = useState<Borrow[]>([]);
  const [borrow, setBorrow] = useState<Borrow>();
  const [tab, setTab] = useState<string>("onLoan");
  const [isOpen, setIsOpen] = useState(false);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchBorrows(tab, currentPage);
  }, [tab, currentPage]);

  const fetchBorrows = async (tab: string, page: number) => {
    setLoading(true);
    try {
      let data;
      if (tab === "complete")
        data = await getBorrowswithPagination({ page, returnOnly: 1 });
      else data = await getFineswithPagination({ page });

      setBorrows(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteBorrow(id);
      await fetchBorrows(tab, currentPage);
    }
  };

  const handleReturnBook = async (returnDate: Date, fine: number) => {
    if (borrow) {
      await returnBook(borrow.id, {
        returnDate,
        fine,
      });

      await fetchBorrows(tab, currentPage);
      setIsOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const columnsHistory: Column<Borrow>[] = [
    {
      key: "id",
      label: "ID",
    },
    {
      key: "book",
      label: "Book",
      render: (value: Book) => value?.title || "-",
    },
    {
      key: "member",
      label: "Member",
      render: (value: Member) => value?.name || "-",
    },
    {
      key: "borrowDate",
      label: "Borrow Date",
      render: (value: string) => format(value, "yyyy-MM-dd"),
    },
    {
      key: "dueDate",
      label: "Due Date",
      render: (value: string) => format(value, "yyyy-MM-dd"),
    },
    {
      key: "returnDate",
      label: "Return Date",
      render: (value: string) => format(value, "yyyy-MM-dd"),
    },
    {
      key: "fine",
      label: "Fine",
    },
  ];

  const columnsOnLoan: Column<Borrow>[] = [
    {
      key: "id",
      label: "ID",
    },
    {
      key: "book",
      label: "Book",
      render: (value: Book) => value?.title || "-",
    },
    {
      key: "member",
      label: "Member",
      render: (value: Member) => value?.name || "-",
    },
    {
      key: "borrowDate",
      label: "Borrow Date",
      render: (value: string) => format(value, "yyyy-MM-dd"),
    },
    {
      key: "dueDate",
      label: "Due Date",
      render: (value: string) => format(value, "yyyy-MM-dd"),
    },
    {
      key: "daysOverdue",
      label: "Days Overdue",
    },
    {
      key: "fine",
      label: "Fine",
    },
  ];

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-4">
        <ReturnDialog
          open={isOpen}
          borrow={borrow}
          onOpenChange={setIsOpen}
          onReturnHandler={handleReturnBook}
        />
        <Card>
          <CardHeader className="flex justify-between items-center mb-4">
            <CardTitle>Borrows</CardTitle>
            <Link href="/borrows/create">
              <Button>Add Borrow</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Tabs
              value={tab}
              onValueChange={(value) => {
                setTab(value);
                setCurrentPage(1);
              }}
              className="gap-4"
            >
              <TabsList className="flex justify-center items-center w-full">
                <TabsTrigger value="onLoan">Books on Loan</TabsTrigger>
                <TabsTrigger value="complete" defaultChecked>
                  Borrow History
                </TabsTrigger>
              </TabsList>
              <TabsContent value="complete">
                {/* <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead>Book</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Return Date</TableHead>
                    <TableHead>Fine</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {borrows.map((borrow) => (
                    <TableRow key={borrow.id}>
                      <TableCell>{borrow.id}</TableCell>
                      <TableCell>{borrow.member?.name}</TableCell>
                      <TableCell>{borrow.book?.title}</TableCell>
                      <TableCell>
                        {format(borrow.borrowDate, "yyyy-MM-dd")}
                      </TableCell>
                      <TableCell>
                        {format(borrow.dueDate, "yyyy-MM-dd")}
                      </TableCell>
                      <TableCell>
                        {borrow.returnDate
                          ? format(borrow.returnDate, "yyyy-MM-dd")
                          : ""}
                      </TableCell>
                      <TableCell>{borrow.fine}</TableCell>
                      <TableCell>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(borrow.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table> */}

                {loading ? (
                  <div className="text-center py-12">Loading data...</div>
                ) : (
                  <DataTable
                    data={borrows}
                    columns={columnsHistory}
                    pagination={pagination}
                    onPageChange={handlePageChange}
                    actions={(borrow) => (
                      <>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(borrow.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  />
                )}
              </TabsContent>
              <TabsContent value="onLoan">
                {/* <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead>Book</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Days Overdue</TableHead>
                    <TableHead>Fine to Pay</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {borrows.map((borrow) => (
                    <TableRow key={borrow.id}>
                      <TableCell>{borrow.id}</TableCell>
                      <TableCell>{borrow.member?.name}</TableCell>
                      <TableCell>{borrow.book?.title}</TableCell>
                      <TableCell>
                        {format(borrow.borrowDate, "yyyy-MM-dd")}
                      </TableCell>
                      <TableCell>
                        {format(borrow.dueDate, "yyyy-MM-dd")}
                      </TableCell>
                      <TableCell>{borrow?.daysOverdue}</TableCell>
                      <TableCell>{borrow.fine}</TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mr-2"
                          onClick={() => {
                            setBorrow(borrow);
                            setIsOpen(true);
                          }}
                        >
                          Be Returned
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(borrow.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table> */}

                {loading ? (
                  <div className="text-center py-12">Loading data...</div>
                ) : (
                  <DataTable
                    data={borrows}
                    columns={columnsOnLoan}
                    pagination={pagination}
                    onPageChange={handlePageChange}
                    actions={(borrow) => (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mr-2"
                          onClick={() => {
                            setBorrow(borrow);
                            setIsOpen(true);
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                          Be Returned
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(borrow.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  />
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
