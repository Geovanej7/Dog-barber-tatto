/** Horizontal rule with a small gold diamond centered on it, used between sections. */
export default function Divider() {
  return (
    <div className="my-6 flex items-center gap-3" role="separator">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-gold/50" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/50 to-gold/50" />
    </div>
  );
}
