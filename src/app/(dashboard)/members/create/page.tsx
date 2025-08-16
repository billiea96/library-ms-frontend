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
import { DateTimePicker } from "@/components/ui/datetime-picker";
import { createMember } from "@/api/members";
import {
  BreadcrumbItem,
  DynamicBreadcrum,
} from "@/components/DynamicBreadcrum";

const breadcrumbItems: BreadcrumbItem[] = [
  {
    label: "Members",
    href: "/members",
  },
  {
    label: "Create",
    href: "/members/create",
  },
];

export default function CreateMemberPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [membershipDate, setMembershipDate] = useState<Date | undefined>(
    new Date()
  );
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && membershipDate) {
      await createMember({ name, email, membershipDate });
      router.push("/members");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <DynamicBreadcrum items={breadcrumbItems} className="px-4 pb-4" />
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Add Member</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            id="form-create-member"
            name="form-create-member"
          >
            <div className="mb-4">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <Label htmlFor="membershipDate">Register Date</Label>
              <DateTimePicker
                hideTime
                required
                onChange={(date) => setMembershipDate(date)}
                value={membershipDate}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="mr-4" form="form-create-member">
            Add Member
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
