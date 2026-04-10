import { ReactNode } from "react";

export default function IconBadge({ children }: { children: ReactNode }) {
  return (
    <div className="w-16 h-16 rounded-full bg-[rgb(255,239,234)] flex items-center justify-center text-[rgb(255,55,1)] mb-5 shrink-0">
      {children}
    </div>
  );
}
