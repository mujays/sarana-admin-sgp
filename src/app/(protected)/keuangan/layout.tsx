import SessionGuard from "@/providers/session-provider";

export default function KeuanganLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SessionGuard sessionKey="session_keuangan">{children}</SessionGuard>;
}
