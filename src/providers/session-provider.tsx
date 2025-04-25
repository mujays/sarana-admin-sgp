"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2Icon } from "lucide-react";

type SessionGuardProps = {
  sessionKey: string;
  children: React.ReactNode;
  redirectTo?: string;
};

export default function SessionGuard({
  sessionKey,
  children,
  redirectTo = "/",
}: SessionGuardProps) {
  const [isVerified, setIsVerified] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const session = localStorage.getItem(sessionKey);
    if (!session) {
      router.replace(redirectTo);
    } else {
      setIsVerified(true);
    }
  }, []);

  if (!isVerified)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader2Icon className="text-blue-500 w-10 h-10 animate-spin" />
      </div>
    );

  console.log({ isVerified });

  return <>{children}</>;
}
