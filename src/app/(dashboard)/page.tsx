"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Users, Clock, Calculator, Search } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";

const features = [
  {
    title: "Borrowing System",
    description: "Track book loans, returns, and calculate fines",
    icon: Clock,
    href: "/borrows",
    color: "bg-purple-500",
  },
  {
    title: "Books Management",
    description: "Add, edit, and manage your library book collection",
    icon: BookOpen,
    href: "/books",
    color: "bg-blue-500",
  },
  {
    title: "Members Directory",
    description: "Manage library members and their information",
    icon: Users,
    href: "/members",
    color: "bg-green-500",
  },
  {
    title: "Book Recommendations",
    description:
      "Get personalized book recommendations based on your preferences",
    icon: Search,
    href: "/recommendations",
    color: "bg-pink-500",
  },
  {
    title: "Character Match",
    description:
      "Calculate the percentage of characters from the first input that appear in the second input",
    icon: Calculator,
    href: "/character-match",
    color: "bg-yellow-500",
  },
];

export default function HomePage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { user, isLoading } = useAuth();

  if (!isClient) return null;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-900">
          Library Management System
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Please login to access the system
        </p>
        <Link href="/login">
          <Button className="mt-4">Go to Login</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Library Management System
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Manage your library&apos;s books, members, and borrowing records
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.title}
              className="transition-shadow hover:shadow-lg"
            >
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${feature.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </div>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={feature.href}>
                  <Button className="w-full">Access {feature.title}</Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
