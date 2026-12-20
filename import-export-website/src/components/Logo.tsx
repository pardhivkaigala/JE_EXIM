import BrandMark from "./BrandMark";

export default function Logo({
  variant = "light",
  prominent = false,
}: {
  variant?: "light" | "dark";
  prominent?: boolean;
}) {
  const wordColor = variant === "light" ? "text-cream" : "text-forest";
  const subColor = variant === "light" ? "text-goldlight" : "text-gold";

  return (
    <a href="#home" className="group flex shrink-0 items-center gap-3">
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f7f2e6] shadow-md shadow-black/20 ring-1 ring-gold/50 transition-transform duration-500 group-hover:scale-[1.03] ${
          prominent
            ? "h-[62px] w-[84px] p-1.5 md:h-[76px] md:w-[104px] md:p-2"
            : "h-[54px] w-[72px] p-1 md:h-[60px] md:w-[80px]"
        }`}
      >
        <BrandMark className="h-full w-full" />
      </span>
      <div className="leading-none">
        <div className={`font-display font-semibold tracking-[0.16em] ${prominent ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"} ${wordColor}`}>
          JAHNAVI
        </div>
        <div className={`mt-1.5 flex items-center gap-2 font-bold ${prominent ? "text-[10px] tracking-[0.32em] md:text-xs" : "text-[10px] tracking-[0.42em] md:text-[11px]"} ${subColor}`}>
          <span className="h-px w-4 bg-gold/70" />
          ENTERPRISES
          <span className="h-px w-4 bg-gold/70" />
        </div>
      </div>
    </a>
  );
}
