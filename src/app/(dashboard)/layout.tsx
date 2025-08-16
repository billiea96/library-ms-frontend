import Header from "@/components/Header";

export const metadata = {
  title: "Library Management System",
  description: "Manage books, members, and borrowing records",
};

export default function DashboarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      </main>
      <footer className="bg-white border-t py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Library Management System. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
