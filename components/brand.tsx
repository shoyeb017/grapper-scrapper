import Link from "next/link";
import { GrapperMark, GrapperWordmark } from "@/components/brand-symbol";
export { GrapperMark } from "@/components/brand-symbol";

export function Brand() {
  return (
    <Link href="/" aria-label="Grapper home" className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">
      <GrapperMark className="h-11 w-11 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 dark:hidden" />
      <GrapperMark variant="white" className="hidden h-11 w-11 shrink-0 dark:block" />
      <span className="flex flex-col gap-1.5">
        <GrapperWordmark className="h-[27px] w-[126px] text-[#10251b] dark:text-white" />
        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Business discovery</span>
      </span>
    </Link>
  );
}
