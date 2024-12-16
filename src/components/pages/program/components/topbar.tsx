"use client";
import { TOPBAR_PROGRAM } from "@/configs/app.config";
import { cn, getLastPath } from "@/lib/utils";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";

function Topbar() {
  const pathname = usePathname();
  const { programId } = useParams();
  const router = useRouter();

  if (
    getLastPath(pathname) === "classroom" ||
    getLastPath(pathname) === "add-template"
  )
    return null;

  return (
    <nav className="bg-background h-10 flex items-center overflow-auto border-b">
      {TOPBAR_PROGRAM.map((el) => (
        <Link
          href={"/program/list/" + programId + el.path}
          className={cn(
            "px-10 whitespace-nowrap hover:bg-primary hover:text-background transition-colors h-full flex items-center cursor-pointer",
            {
              "border-b-2 border-primary": getLastPath(pathname).startsWith(
                getLastPath(el.path)
              ),
            }
          )}
          key={el.path}
        >
          {el.name}
        </Link>
      ))}
    </nav>
  );
}

export default Topbar;
