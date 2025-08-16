/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { getBookById, updateBook } from "@/api/books";
import { Checkbox } from "@/components/ui/checkbox";
import {
  BreadcrumbItem,
  DynamicBreadcrum,
} from "@/components/DynamicBreadcrum";

const breadcrumbItems: BreadcrumbItem[] = [
  {
    label: "Books",
    href: "/books",
  },
  {
    label: "Edit",
    href: "/books/edit",
  },
];

export default function EditBookPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [available, setAvailable] = useState(true);
  const router = useRouter();

  const fetchBook = async () => {
    const book = await getBookById(id);

    if (book) {
      setTitle(book.data.title);
      setAuthor(book.data.author);
      setIsbn(book.data.isbn);
      setAvailable(book.data.available);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title && author && isbn) {
      await updateBook(id, { title, author, isbn });
      router.push("/books");
    }
  };

  useEffect(() => {
    fetchBook();
  }, [id]);

  return (
    <div className="container mx-auto p-4">
      <DynamicBreadcrum items={breadcrumbItems} className="px-4 pb-4" />
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Edit Book</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            id="form-edit-book"
            name="form-edit-book"
          >
            <div className="mb-4">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <Label htmlFor="isbn">ISBN</Label>
              <Input
                id="isbn"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                required
              />
            </div>
            <div className="mb-4 flex items-center gap-2">
              <Checkbox
                id="available"
                name="available"
                checked={available}
                disabled
                onCheckedChange={(value) => setAvailable(Boolean(value))}
              ></Checkbox>
              <Label htmlFor="available">Is Available</Label>
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="mr-4" form="form-edit-book">
            Update Book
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
