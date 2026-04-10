export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[rgb(255,55,1)] shrink-0">
        <span className="text-white font-black text-xl leading-none">L</span>
      </span>
      <span className="text-2xl font-bold text-neutral-900 tracking-tight">
        Lingua<span className="text-[rgb(255,55,1)]">-e</span>
      </span>
    </div>
  );
}
