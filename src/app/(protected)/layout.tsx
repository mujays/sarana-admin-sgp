import Sidebar from "@/components/shared/layout/sidebar";
import Navbar from "@/components/shared/layout/navbar";
import { AntdRegistry } from "@ant-design/nextjs-registry";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AntdRegistry>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="grow flex-1 bg-secondary min-w-0">
          <Navbar />
          {children}
        </main>
      </div>
    </AntdRegistry>
  );
}
