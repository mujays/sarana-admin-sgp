import { Toaster } from "@/components/shared/sonner";
import "./globals.css";
import QueryProvider from "@/providers/query-client";
import NextTopLoader from "nextjs-toploader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NextTopLoader />
        <QueryProvider>{children}</QueryProvider>
        <Toaster theme="light" richColors position="top-right" />
      </body>
    </html>
  );
}
