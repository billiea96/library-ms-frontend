"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { getAvailableBooks } from "@/api/books";
import { Book, Member } from "@/types";
import { getMembers } from "@/api/members";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { Combobox } from "@/components/ui/combobox";
import { DateTimePicker } from "@/components/ui/datetime-picker";
import { borrowBook } from "@/api/borrows";
import {
  BreadcrumbItem,
  DynamicBreadcrum,
} from "@/components/DynamicBreadcrum";

const breadcrumbItems: BreadcrumbItem[] = [
  {
    label: "Borrows",
    href: "/borrows",
  },
  {
    label: "Create",
    href: "/borrows/create",
  },
];

export default function CreateBorrowPage() {
  const [loaded, setLoaded] = useState(false);
  const [books, setBooks] = useState<Book[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [memberId, setMemberId] = useState("");
  const [bookId, setBookId] = useState("");
  const [borrowDate, setBorrowDate] = useState<Date | undefined>(new Date());
  const router = useRouter();

  useEffect(() => {
    setLoaded(true);
  }, []);

  const fetchData = async () => {
    const dataBook = await getAvailableBooks();
    const dataMember = await getMembers();

    setBooks(dataBook.data);
    setMembers(dataMember.data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log(memberId, bookId, borrowDate);
    if (memberId && bookId && borrowDate) {
      await borrowBook({
        memberId,
        bookId,
        borrowDate: borrowDate,
      });
      router.push("/borrows");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!loaded) return null;

  return (
    <div className="container mx-auto p-4">
      <DynamicBreadcrum items={breadcrumbItems} className="px-4 pb-4" />
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Add Borrow</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            id="form-create-borrow"
            name="form-create-borrow"
          >
            <div className="mb-4 w-full">
              <Label htmlFor="memberId">Member</Label>
              <Select
                required
                onValueChange={(value) => setMemberId(value)}
                defaultValue={memberId}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select member" />
                </SelectTrigger>
                <SelectContent className="w-full">
                  {members.map((member) => (
                    <SelectItem key={member.id} value={String(member.id)}>
                      {member.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* <div className="mb-4 w-full">
              <Label htmlFor="memberId">Member</Label>
              <Combobox
                value={memberId}
                options={members.map((member) => ({
                  label: member.name,
                  value: String(member.id),
                }))}
                onSelect={(value) => setMemberId(value)}
                placeholder="Search member ..."
              />
            </div> */}
            <div className="mb-4 w-full">
              <Label htmlFor="memberId">Book</Label>
              <Select
                required
                onValueChange={(value) => setBookId(value)}
                defaultValue={bookId}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select book" />
                </SelectTrigger>
                <SelectContent className="w-full">
                  {books.map((book) => (
                    <SelectItem key={book.id} value={String(book.id)}>
                      {book.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="mb-4">
              <Label htmlFor="borrowDate">Borrow Date</Label>
              <DateTimePicker
                hideTime
                required
                onChange={(date) => setBorrowDate(date)}
                value={borrowDate}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="mr-4" form="form-create-borrow">
            Save
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.back()}
          >
            Back
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
