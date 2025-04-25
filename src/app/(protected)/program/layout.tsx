import SessionGuard from "@/providers/session-provider";

export default function ProgramLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SessionGuard sessionKey="session_program">{children}</SessionGuard>;
}
