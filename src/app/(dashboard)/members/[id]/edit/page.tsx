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
import { DateTimePicker } from "@/components/ui/datetime-picker";
import { getMemberById, updateMember } from "@/api/members";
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
    label: "Edit",
    href: "/members/edit",
  },
];

export default function EditMemberPage({ params }: { params: { id: string } }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [membershipDate, setMembershipDate] = useState<Date | undefined>(
    new Date()
  );
  const router = useRouter();

  const fetchMember = async () => {
    const member = await getMemberById(params.id);
    if (member) {
      setName(member.data.name);
      setEmail(member.data.email);
      setMembershipDate(new Date(member.data.membershipDate));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && membershipDate) {
      await updateMember(params.id, { name, email, membershipDate });
      router.push("/members");
    }
  };

  useEffect(() => {
    fetchMember();
  }, [params.id]);

  return (
    <div className="container mx-auto p-4">
      <DynamicBreadcrum items={breadcrumbItems} className="px-4 pb-4" />
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Edit Member</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            id="form-edit-member"
            name="form-edit-member"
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
          <Button type="submit" className="mr-4" form="form-edit-member">
            Update Member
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
