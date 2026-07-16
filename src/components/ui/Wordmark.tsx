/**
 * AIDEC wordmark — white bold uppercase lettering on a blue gradient pill,
 * with a lighter frosted backer offset behind it. Self-contained: reads well
 * on both light (navbar) and dark (footer) surfaces, so it needs no inversion.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-center ${className}`}>
      {/* frosted offset backer peeking out on the sides */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-[2px] -left-[6px] -right-[6px] rounded-[12px] bg-[#9fb6ec]/45"
      />
      {/* gradient pill */}
      <span className="relative rounded-[10px] bg-[linear-gradient(155deg,#3168ff_0%,#1541c9_52%,#0a2372_100%)] px-[13px] py-[5px] shadow-[0_8px_18px_-8px_rgba(17,52,180,0.65),inset_0_1px_0_rgba(255,255,255,0.28)]">
        <span className="block text-[15px] font-extrabold uppercase leading-none tracking-[0.08em] text-white">
          AIDEC
        </span>
      </span>
    </span>
  );
}
