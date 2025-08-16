"use client";

import { useState } from "react";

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
import { createBook } from "@/api/books";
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
    label: "Create",
    href: "/books/create",
  },
];

export default function CreateBookPage() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title && author && isbn) {
      await createBook({ title, author, isbn });
      router.push("/books");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <DynamicBreadcrum items={breadcrumbItems} className="px-4 pb-4" />
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Add Book</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            id="form-create-book"
            name="form-create-book"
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
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="mr-4" form="form-create-book">
            Add Book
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
