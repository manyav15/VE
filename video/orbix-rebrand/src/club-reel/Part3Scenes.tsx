import React from "react";
import { Lock, Cpu } from "lucide-react";
import {
  FONT_BODY,
  FONT_DISPLAY,
  FONT_SANS,
  FONT_SERIF,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from "./motion";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Scene 09 (51.85s - 55.65s):
 * Mint studio backdrop with glossy translucent spheres & green arc.
 * Tablet frame rotates forward displaying "YOUR / EVENT FLOW / IN ONE PLACE".
 * Transitions to pill header "Tickets & Check-in" + 3 crisp pill rows.
 */
export const Scene09MintTickets: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 51.85;
  const tabIn = easeOutBack(prog(lt, 0.0, 0.72), 1.18);
  const tabOut = easeInOutCubic(prog(t, 53.35, 53.85));
  const detailIn = easeOutQuart(prog(t, 53.55, 54.15));

  const rows = [
    "Instant QR Ticket Pass",
    "Live Camera Check-in",
    "Attendee Roster Sync",
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(170deg, #F6FDF9 0%, #CFF2DD 52%, #7CCCA0 100%)",
        overflow: "hidden",
      }}
    >
      {/* Sweeping Deep Emerald Arc */}
      <div
        style={{
          position: "absolute",
          left: -260,
          bottom: -240,
          width: 960,
          height: 960,
          borderRadius: "50%",
          border: "120px solid rgba(22, 101, 52, 0.24)",
        }}
      />

      {/* Glossy Translucent Glass Spheres */}
      <div
        style={{
          position: "absolute",
          right: 70,
          top: 280 + Math.sin(t * 1.4) * 18,
          width: 110,
          height: 110,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.98) 0%, rgba(220,252,231,0.5) 55%, rgba(22,163,74,0.22) 100%)",
          boxShadow: "0 18px 34px rgba(16,90,50,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 80,
          bottom: 330 + Math.cos(t * 1.2) * 20,
          width: 150,
          height: 150,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0%, rgba(209,250,229,0.55) 55%, rgba(16,185,129,0.25) 100%)",
          boxShadow: "0 20px 38px rgba(16,90,50,0.16)",
        }}
      />

      {/* Phase 1: Tablet Frame */}
      {t < 53.95 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 720,
            height: 980,
            borderRadius: 56,
            padding: 26,
            background: "#1B1E23",
            boxShadow: "0 46px 100px rgba(15,65,40,0.28)",
            transform: `translate(-50%, -50%) perspective(1600px) rotateY(${lerp(24, 0, Math.min(1, tabIn))}deg) scale(${Math.max(0.01, tabIn * (1 + tabOut * 0.28))})`,
            opacity: clamp01(tabIn) * (1 - tabOut),
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 36,
              background: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 56,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 600,
                color: "#1B2E24",
                marginBottom: 14,
              }}
            >
              YOUR
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 102,
                lineHeight: 0.96,
                color: "#0F1E16",
                letterSpacing: "0.02em",
                marginBottom: 30,
              }}
            >
              EVENT
              <br />
              FLOW
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: 700,
                color: "#166534",
                letterSpacing: "0.04em",
              }}
            >
              IN ONE PLACE
            </div>
          </div>
        </div>
      )}

      {/* Phase 2: "Tickets & Check-in" + 3 Clean Glass Rows */}
      {t >= 53.5 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 840,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: detailIn,
          }}
        >
          <div
            style={{
              width: "100%",
              padding: "40px 44px",
              borderRadius: 999,
              background: "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(240,253,244,0.88))",
              boxShadow: "0 24px 60px rgba(15,80,45,0.16)",
              border: "2px solid rgba(255,255,255,0.9)",
              textAlign: "center",
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              color: "#14532D",
              letterSpacing: "-0.02em",
              transform: `translateY(${lerp(42, 0, detailIn)}px)`,
            }}
          >
            Tickets &amp; Check-in
          </div>

          {rows.map((label, i) => {
            const rp = easeOutBack(
              prog(t, 53.85 + i * 0.22, 54.35 + i * 0.22),
              1.18
            );
            return (
              <div
                key={label}
                style={{
                  width: "88%",
                  padding: "30px 40px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.88)",
                  boxShadow: "0 18px 40px rgba(15,80,45,0.13)",
                  border: "2px solid rgba(255,255,255,0.95)",
                  textAlign: "center",
                  fontFamily: FONT_BODY,
                  fontSize: 40,
                  fontWeight: 700,
                  color: "#1F2937",
                  opacity: clamp01(rp),
                  transform: `translateY(${lerp(36, 0, rp)}px)`,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/**
 * Scene 10 (55.65s - 60.60s):
 * Cool blue-slate gradient backdrop.
 * 3D white icon trio:
 *   1. Padlock tile: "Verified" (55.65 - 56.90)
 *   2. Microchip tile with radiating circuit traces: "Scalable" (56.90 - 58.60)
 *   3. Radial connected network graph: "Connected" (58.60 - 60.60)
 */
export const Scene10SlateTrio: React.FC<{ t: number }> = ({ t }) => {
  const is1 = t < 56.9;
  const is2 = t >= 56.9 && t < 58.6;
  const is3 = t >= 58.6;

  const p1 = easeOutBack(prog(t, 55.65, 56.25), 1.3);
  const p2 = easeOutBack(prog(t, 56.9, 57.5), 1.25);
  const circuitP = easeOutCubic(prog(t, 57.05, 58.0));
  const p3 = easeOutQuart(prog(t, 58.6, 59.5));

  const ringNodes = Array.from({ length: 8 }).map((_, i) => {
    const a = (i * Math.PI * 2) / 8 - Math.PI / 2;
    return { x: 540 + Math.cos(a) * 330, y: 960 + Math.sin(a) * 330 };
  });
  const outerNodes = Array.from({ length: 12 }).map((_, i) => {
    const a = (i * Math.PI * 2) / 12;
    return { x: 540 + Math.cos(a) * 560, y: 960 + Math.sin(a) * 560 };
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(160deg, #98A5BD 0%, #7C8DAE 52%, #63769B 100%)",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 1. 3D White Padlock: "Verified" */}
      {is1 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${Math.max(0.01, p1)})`,
            opacity: clamp01(p1),
          }}
        >
          {/* Padlock Shackle */}
          <div
            style={{
              width: 240,
              height: 150,
              borderRadius: "130px 130px 0 0",
              border: "42px solid #F1F5F9",
              borderBottom: "none",
              marginBottom: -28,
              boxShadow: "inset 0 8px 18px rgba(0,0,0,0.08)",
            }}
          />
          <div
            style={{
              width: 440,
              height: 360,
              borderRadius: 56,
              background: "linear-gradient(180deg, #FFFFFF 0%, #E5E9F2 100%)",
              boxShadow: "0 40px 80px rgba(30,45,80,0.34), inset 0 4px 10px #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <Lock size={44} color="#475569" strokeWidth={2.5} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 72,
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "-0.02em",
              }}
            >
              Verified
            </div>
          </div>
        </div>
      )}

      {/* 2. 3D White Microchip + Circuit Traces: "Scalable" */}
      {is2 && (
        <>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0 }}
          >
            {[290, 410, 540, 670, 790].map((cx, i) => (
              <g key={i}>
                <path
                  d={`M ${cx} 680 L ${cx} 420 L ${cx + (i - 2) * 55} 260 L ${cx + (i - 2) * 55} -20`}
                  fill="none"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray="900"
                  strokeDashoffset={900 * (1 - circuitP)}
                />
                <path
                  d={`M ${cx} 1240 L ${cx} 1500 L ${cx + (i - 2) * 55} 1660 L ${cx + (i - 2) * 55} 1940`}
                  fill="none"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray="900"
                  strokeDashoffset={900 * (1 - circuitP)}
                />
              </g>
            ))}
            {[740, 860, 960, 1060, 1180].map((cy, i) => (
              <g key={`h${i}`}>
                <line
                  x1={lerp(280, -40, circuitP)}
                  y1={cy}
                  x2="280"
                  y2={cy}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <line
                  x1="800"
                  y1={cy}
                  x2={lerp(800, 1120, circuitP)}
                  y2={cy}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </svg>

          <div
            style={{
              width: 520,
              height: 520,
              borderRadius: 62,
              background: "linear-gradient(180deg, #FFFFFF 0%, #E5E9F2 100%)",
              boxShadow: "0 44px 90px rgba(30,45,80,0.34), inset 0 4px 10px #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${Math.max(0.01, p2)})`,
              position: "relative",
              zIndex: 5,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 78,
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "-0.02em",
              }}
            >
              Scalable
            </div>
          </div>
        </>
      )}

      {/* 3. Radial Connected Network Graph: "Connected" */}
      {is3 && (
        <>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0 }}
          >
            {ringNodes.map((n, i) => (
              <g key={i}>
                <line
                  x1="540"
                  y1="960"
                  x2={lerp(540, n.x, p3)}
                  y2={lerp(960, n.y, p3)}
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="16"
                />
                {outerNodes.map((o, j) => {
                  const dist = Math.hypot(o.x - n.x, o.y - n.y);
                  if (dist > 340) return null;
                  return (
                    <line
                      key={`${i}-${j}`}
                      x1={n.x}
                      y1={n.y}
                      x2={lerp(n.x, o.x, p3)}
                      y2={lerp(n.y, o.y, p3)}
                      stroke="rgba(255,255,255,0.75)"
                      strokeWidth="12"
                    />
                  );
                })}
              </g>
            ))}
            {ringNodes.map((n, i) => (
              <circle
                key={`c${i}`}
                cx={lerp(540, n.x, p3)}
                cy={lerp(960, n.y, p3)}
                r={52}
                fill="#F8FAFC"
              />
            ))}
            {outerNodes.map((o, i) => (
              <circle
                key={`o${i}`}
                cx={lerp(540, o.x, p3)}
                cy={lerp(960, o.y, p3)}
                r={36}
                fill="rgba(255,255,255,0.9)"
              />
            ))}
          </svg>

          <div
            style={{
              width: 340,
              height: 340,
              borderRadius: "50%",
              background: "linear-gradient(180deg, #FFFFFF 0%, #E2E8F0 100%)",
              boxShadow: "0 30px 70px rgba(30,45,80,0.34)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              zIndex: 5,
              transform: `scale(${lerp(0.75, 1, p3)})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              Connected
            </div>
          </div>
        </>
      )}
    </div>
  );
};

/**
 * Scene 11 (60.60s - 66.80s):
 * Warm cream canvas with glossy floating coral-orange, crimson, and green spheres.
 * 60.60 - 62.65: "NEVER / MANAGE / ALONE"
 * 62.65 - 64.50: "Team Workspaces / Live Announcements / Orbits Recognition"
 * 64.50 - 66.80: Serif headline above: "Built for / Campus Clubs"
 */
export const Scene11NeverAlone: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 60.6;
  const p1In = easeOutQuart(prog(lt, 0.0, 0.55));
  const p1Out = easeInOutCubic(prog(t, 62.35, 62.75));
  const p2In = easeOutQuart(prog(t, 62.55, 63.15));
  const p3In = easeOutQuart(prog(t, 64.45, 65.1));

  const spheres = [
    { x: 640, y: 260, s: 410, bg: "radial-gradient(circle at 30% 30%, #FFBE5C, #F97316 55%, #DC2626 100%)" },
    { x: 1055, y: 760, s: 270, bg: "radial-gradient(circle at 35% 30%, #FB7185, #BE123C 70%, #881337 100%)" },
    { x: 118, y: 1320, s: 150, bg: "radial-gradient(circle at 30% 30%, #A3E635, #16A34A 65%, #14532D 100%)" },
    { x: 820, y: 1620, s: 400, bg: "radial-gradient(circle at 30% 30%, #FDE047, #F97316 62%, #B91C1C 100%)" },
    { x: 170, y: 1720, s: 190, bg: "radial-gradient(circle at 32% 28%, #86EFAC, #16A34A 70%, #052E16 100%)" },
    { x: 460, y: 540, s: 44, bg: "radial-gradient(circle at 30% 30%, #F9A8D4, #BE123C)" },
    { x: 180, y: 180, s: 58, bg: "radial-gradient(circle at 30% 30%, #FDE047, #EA580C)" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, #FFFDF8 0%, #FDF4EB 100%)",
        overflow: "hidden",
      }}
    >
      {/* Floating Glossy Warm Spheres */}
      {spheres.map((sp, i) => {
        const dx = Math.sin(t * 0.8 + i * 1.3) * 28;
        const dy = Math.cos(t * 0.7 + i * 1.7) * 34 - lt * 12;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: sp.x + dx,
              top: sp.y + dy,
              width: sp.s,
              height: sp.s,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              background: sp.bg,
              boxShadow: "0 30px 70px rgba(180,50,30,0.18)",
              opacity: i >= 5 ? 0.92 : lerp(0.95, 0.72, p2In),
            }}
          />
        );
      })}

      {/* Phase 1: "NEVER / MANAGE / ALONE" */}
      {t < 62.85 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            opacity: p1In * (1 - p1Out),
            transform: `translateY(${lerp(48, 0, p1In) - p1Out * 55}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              color: "#1B130E",
              letterSpacing: "0.02em",
              marginBottom: -10,
              marginLeft: -220,
            }}
          >
            NEVER
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 210,
              lineHeight: 0.9,
              color: "#120B07",
              letterSpacing: "0.01em",
            }}
          >
            MANAGE
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 96,
              lineHeight: 0.95,
              color: "#1B130E",
              marginLeft: 210,
              marginTop: 6,
            }}
          >
            ALONE
          </div>
        </div>
      )}

      {/* Phase 2 & 3: Serif "Built for Campus Clubs" + Stack */}
      {t >= 62.5 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 76px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.05,
              color: "#5C1B2A",
              marginBottom: 46,
              opacity: p3In,
              transform: `translateY(${lerp(36, 0, p3In)}px)`,
            }}
          >
            Built for
            <br />
            Campus Clubs
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
              opacity: p2In,
              transform: `translateY(${lerp(42, 0, p2In)}px)`,
            }}
          >
            {[
              "Team Workspaces",
              "Live Announcements",
              "Orbits Recognition",
            ].map((line) => (
              <div
                key={line}
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 56,
                  fontWeight: 900,
                  color: "#3F101B",
                  letterSpacing: "-0.02em",
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
