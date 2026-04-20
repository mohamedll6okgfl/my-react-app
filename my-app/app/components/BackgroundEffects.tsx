export default function BackgroundEffects() {
  return (
    <>
      {/* Grid overlay */}
      <div className="bg-grid"></div>

      {/* Floating orbs */}
      <div
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 600,
          height: 600,
          background: "rgba(108,99,255,0.12)",
          top: -200,
          right: -100,
          filter: "blur(120px)",
          animation: "orbFloat 20s ease-in-out infinite",
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 500,
          height: 500,
          background: "rgba(0,212,170,0.08)",
          bottom: -150,
          left: -100,
          filter: "blur(120px)",
          animation: "orbFloat 20s ease-in-out infinite -7s",
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 400,
          height: 400,
          background: "rgba(255,107,157,0.06)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          filter: "blur(120px)",
          animation: "orbFloat 20s ease-in-out infinite -14s",
        }}
      />
    </>
  );
}
