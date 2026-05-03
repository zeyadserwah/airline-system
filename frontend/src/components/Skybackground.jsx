// Each cloud is built from multiple overlapping circles using box-shadow
// to create a soft, puffy, realistic shape — no images needed.

const clouds = [
  { top: "4%",  size: 1.4, duration: 80,  delay: 0,   opacity: 0.9  },
  { top: "12%", size: 1.0, duration: 100, delay: 20,  opacity: 0.75 },
  { top: "8%",  size: 1.7, duration: 120, delay: 40,  opacity: 0.85 },
  { top: "20%", size: 0.8, duration: 90,  delay: 60,  opacity: 0.65 },
  { top: "35%", size: 1.2, duration: 110, delay: 80,  opacity: 0.80 },
  { top: "50%", size: 0.9, duration: 95,  delay: 100, opacity: 0.70 },
  { top: "62%", size: 1.5, duration: 130, delay: 55,  opacity: 0.75 },
  { top: "48%", size: 1.1, duration: 105, delay: 75,  opacity: 0.72 },
  { top: "70%", size: 1.3, duration: 115, delay: 35,  opacity: 0.65 },
  { top: "78%", size: 1.0, duration: 125, delay: 10,  opacity: 0.60 },
  { top: "80%", size: 1.0, duration: 125, delay: 0,  opacity: 0.60 }
];

function Cloud({ top, size, duration, delay, opacity }) {
  const base = 60 * size;

  const style = {
    position: "absolute",
    top,
    left: "-320px",
    width: `${base * 2.8}px`,
    height: `${base}px`,
    opacity,
    animation: `floatCloud ${duration}s linear ${delay}s infinite`,
    filter: "blur(2px)",
    willChange: "transform",
  };

  // Main cloud body — a rounded white rectangle
  const bodyStyle = {
    position: "absolute",
    bottom: 0,
    left: `${base * 0.3}px`,
    width: `${base * 2.2}px`,
    height: `${base * 0.55}px`,
    background: "white",
    borderRadius: "50px",
    boxShadow: `
      ${base * 0.4}px ${-base * 0.1}px 0 ${base * 0.05}px rgba(255,255,255,0.9),
      ${base * 0.9}px ${-base * 0.05}px 0 ${base * 0.02}px rgba(255,255,255,0.85),
      ${base * 1.4}px ${-base * 0.08}px 0 ${base * 0.04}px rgba(255,255,255,0.9)
    `,
  };

  // Left puff
  const puff1Style = {
    position: "absolute",
    bottom: `${base * 0.4}px`,
    left: `${base * 0.4}px`,
    width:  `${base * 0.75}px`,
    height: `${base * 0.75}px`,
    background: "white",
    borderRadius: "50%",
    boxShadow: `0 ${base * 0.08}px ${base * 0.15}px rgba(200,220,255,0.3)`,
  };

  // Center puff (tallest)
  const puff2Style = {
    position: "absolute",
    bottom: `${base * 0.42}px`,
    left: `${base * 0.9}px`,
    width:  `${base * 0.95}px`,
    height: `${base * 0.95}px`,
    background: "white",
    borderRadius: "50%",
    boxShadow: `0 ${base * 0.1}px ${base * 0.2}px rgba(200,220,255,0.25)`,
  };

  // Right puff
  const puff3Style = {
    position: "absolute",
    bottom: `${base * 0.38}px`,
    left: `${base * 1.55}px`,
    width:  `${base * 0.7}px`,
    height: `${base * 0.7}px`,
    background: "white",
    borderRadius: "50%",
    boxShadow: `0 ${base * 0.08}px ${base * 0.15}px rgba(200,220,255,0.3)`,
  };

  // Tiny extra puff for detail
  const puff4Style = {
    position: "absolute",
    bottom: `${base * 0.35}px`,
    left: `${base * 0.2}px`,
    width:  `${base * 0.45}px`,
    height: `${base * 0.45}px`,
    background: "rgba(255,255,255,0.9)",
    borderRadius: "50%",
  };

  return (
    <div style={style}>
      <div style={bodyStyle} />
      <div style={puff1Style} />
      <div style={puff2Style} />
      <div style={puff3Style} />
      <div style={puff4Style} />
    </div>
  );
}

export default function SkyBackground() {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: -1,
      overflow: "hidden",
      // Sky gradient — deep blue at top, lighter horizon at bottom
      background: "linear-gradient(to bottom, #1a6fad 0%, #3a9bd5 35%, #74c0e8 65%, #b8dff5 100%)",
    }}>
      {/* Sun glow in top-right */}
      <div style={{
        position: "absolute",
        top: "-80px",
        right: "-80px",
        width: "320px",
        height: "320px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,240,180,0.35) 0%, rgba(255,220,100,0.12) 50%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Subtle horizon haze */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "35%",
        background: "linear-gradient(to top, rgba(185,225,245,0.45) 0%, transparent 100%)",
        pointerEvents: "none",
      }} />

      {/* Clouds */}
      {clouds.map((cloud, i) => (
        <Cloud key={i} {...cloud} />
      ))}
    </div>
  );
}