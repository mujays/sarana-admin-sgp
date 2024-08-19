import "core-js/full/promise/with-resolvers";

import Topbar from "@/components/pages/program/components/topbar";

export default function DetailProgramLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Topbar />
      {children}
    </div>
  );
}
