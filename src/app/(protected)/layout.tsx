import Sidebar from "@/components/shared/layout/sidebar";
import Navbar from "@/components/shared/layout/navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="grow flex-1 bg-secondary min-w-0">
        <Navbar />
        {children}
      </main>
    </div>
  );
}
