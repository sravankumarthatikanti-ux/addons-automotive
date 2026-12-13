// Decorative only. The page stays available if the motion controller never starts.
export function Loader() {
  return (
    <div data-intro aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[90] grid place-items-center bg-[#191613] text-center text-ivory">
      <div className="relative overflow-hidden">
        <div data-intro-name className="display text-[clamp(3rem,9vw,8rem)]">Add—Ons</div>
        <div className="mt-3 font-mono text-[clamp(.65rem,1.4vw,1.25rem)] tracking-[.52em] uppercase">Automotive</div>
        <div data-glint className="absolute inset-0" />
      </div>
    </div>
  )
}
