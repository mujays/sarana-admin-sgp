import { cn } from "@/lib/utils";

const TabFilter = ({ children, isActive, onClick }: { children: React.ReactNode; isActive: boolean; onClick: () => void }) => (
  <div
    className={cn("w-full cursor-pointer bg-secondary py-2 text-center", {
      "bg-indigo-400 text-background": isActive,
      "rounded-l-lg": children === "All" || children === "Core",
      "rounded-r-lg": children === "PCF" || children === "Kesiswaan",
    })}
    onClick={onClick}
  >
    {children}
  </div>
);

export default TabFilter;
