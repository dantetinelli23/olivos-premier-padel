export default function ScrollIndicator() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10,
      }}
      className="text-carbon-olivado/60 flex flex-col items-center gap-1"
    >
      <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
      <span style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        Ver más
      </span>
    </div>
  );
}
