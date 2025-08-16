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
import { Member, Pagination } from "@/types";
import {
  deleteMember,
  // getMembers,
  getMemberswithPagination,
} from "@/api/members";
import { format } from "date-fns";
import { Column, DataTable } from "@/components/ui/datatables";
import { Pencil, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchMember(currentPage);
  }, [currentPage]);

  const fetchMember = async (page: number = 1) => {
    try {
      const data = await getMemberswithPagination(page);
      setMembers(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteMember(id);
      fetchMember();
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const columns: Column<Member>[] = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    {
      key: "membershipDate",
      label: "Join Date",
      render: (value: string) => format(value, "yyyy-MM-dd"),
    },
  ];

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader className="flex justify-between items-center mb-4">
            <CardTitle>Members</CardTitle>
            <Link href="/members/create">
              <Button>Add Member</Button>
            </Link>
          </CardHeader>
          <CardContent>
            {/* <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Membership Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>{member.id}</TableCell>
                  <TableCell>{member.name}</TableCell>
                  <TableCell>{member.email}</TableCell>
                  <TableCell>
                    {format(member.membershipDate, "yyyy-MM-dd")}
                  </TableCell>
                  <TableCell>
                    <Link href={`/members/${member.id}/edit`}>
                      <Button variant="outline" size="sm" className="mr-2">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(member.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table> */}

            {loading ? (
              <div className="text-center py-12">Loading members...</div>
            ) : (
              <DataTable
                data={members}
                columns={columns}
                pagination={pagination}
                onPageChange={handlePageChange}
                actions={(member) => (
                  <>
                    <Link href={`/members/${member.id}/edit`}>
                      <Button variant="outline" size="sm">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(member.id)}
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
