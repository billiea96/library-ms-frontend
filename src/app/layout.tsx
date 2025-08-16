import { AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";

export const metadata = {
  title: "Library Management System",
  description: "Manage books, members, and borrowing records",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body data-new-gr-c-s-check-loaded="14.1248.0" data-gr-ext-installed="">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
