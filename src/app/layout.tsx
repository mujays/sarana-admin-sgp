import { Toaster } from "@/components/shared/sonner";
import "./globals.css";
import QueryProvider from "@/providers/query-client";
import NextTopLoader from "nextjs-toploader";
import { AntdRegistry } from "@ant-design/nextjs-registry";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NextTopLoader />
        <QueryProvider>
          <AntdRegistry>{children}</AntdRegistry>
        </QueryProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}
