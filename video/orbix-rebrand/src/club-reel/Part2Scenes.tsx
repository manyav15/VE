import React from "react";
import { Sparkles } from "lucide-react";
import {
  FONT_BODY,
  FONT_DISPLAY,
  FONT_SANS,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from "./motion";
import { PhoneMockup, SquareGridBg } from "./Shared";

/**
 * Scene 05 (30.25s - 33.05s):
 * Warm cream subtle grid canvas.
 * "EVERYTHING [ORGANIZED] / [ACCESSIBLE] ANYWHERE" with yellow highlighter wipes.
 * Vertical dark card rotates/splits into 4 glowing stage tiles along a timeline arrow.
 */
export const Scene05OrganizedTimeline: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 30.25;
  const hi1 = easeOutCubic(prog(lt, 0.25, 0.72));
  const hi2 = easeOutCubic(prog(lt, 0.68, 1.15));
  const splitP = easeInOutCubic(prog(lt, 0.35, 1.15));
  const lineP = easeOutCubic(prog(lt, 0.9, 1.7));

  const stages = [
    { label: "01 SETUP", bg: "linear-gradient(135deg, #FF703F 0%, #FFB020 100%)", x: -327, w: 196 },
    { label: "02 TICKETS", bg: "linear-gradient(135deg, #FFCC00 0%, #FFE600 100%)", x: -109, w: 196 },
    { label: "03 CHECK-IN", bg: "linear-gradient(135deg, #FFE600 0%, #F59E0B 100%)", x: 109, w: 196 },
    { label: "04 CERTS", bg: "linear-gradient(135deg, #3B0B9A 0%, #160442 100%)", x: 327, w: 196 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, #FDF8F4 0%, #F2E2DA 100%)",
        overflow: "hidden",
      }}
    >
      <SquareGridBg lineColor="rgba(160,120,105,0.14)" size={90} />

      {/* Highlighted Headline */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 60,
          right: 60,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 54,
              color: "#2E1547",
              letterSpacing: "0.02em",
            }}
          >
            EVERYTHING
          </span>
          <span style={{ position: "relative", display: "inline-block", padding: "2px 16px" }}>
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#FFE600",
                transformOrigin: "left center",
                transform: `scaleX(${hi1})`,
                borderRadius: 6,
              }}
            />
            <span
              style={{
                position: "relative",
                fontFamily: FONT_DISPLAY,
                fontSize: 100,
                lineHeight: 1.02,
                color: "#1B0733",
              }}
            >
              ORGANIZED
            </span>
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            marginTop: 14,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <span style={{ position: "relative", display: "inline-block", padding: "2px 16px" }}>
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#FFE600",
                transformOrigin: "left center",
                transform: `scaleX(${hi2})`,
                borderRadius: 6,
              }}
            />
            <span
              style={{
                position: "relative",
                fontFamily: FONT_DISPLAY,
                fontSize: 100,
                lineHeight: 1.02,
                color: "#1B0733",
              }}
            >
              ACCESSIBLE
            </span>
          </span>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 52,
              color: "#2E1547",
              letterSpacing: "0.02em",
            }}
          >
            ANYWHERE
          </span>
        </div>
      </div>

      {/* Center Dark Card Splitting into 4 Timeline Gradient Tiles */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 990,
          width: 900,
          height: 360,
          transform: "translate(-50%, -50%)",
        }}
      >
        {stages.map((st, idx) => (
          <div
            key={st.label}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: lerp(340, st.w, splitP),
              height: lerp(520, 260, splitP),
              borderRadius: 12,
              background: st.bg,
              transform: `translate(-50%, -50%) translateX(${lerp(0, st.x, splitP)}px)`,
              boxShadow: "0 20px 50px rgba(45,16,80,0.22)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              paddingBottom: 22,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                color: idx === 3 ? "#FFFFFF" : "#1B0733",
                opacity: easeOutCubic(prog(lt, 1.05 + idx * 0.12, 1.45 + idx * 0.12)),
              }}
            >
              {st.label}
            </div>
          </div>
        ))}

        {/* Horizontal Timeline Connector Arrow */}
        <svg
          width="900"
          height="100"
          viewBox="0 0 900 100"
          style={{
            position: "absolute",
            left: 0,
            top: 130,
            overflow: "visible",
          }}
        >
          <line
            x1="120"
            y1="50"
            x2={lerp(120, 770, lineP)}
            y2="50"
            stroke="#16072B"
            strokeWidth="4"
          />
          {stages.map((st, idx) => (
            <circle
              key={idx}
              cx={450 + st.x}
              cy="50"
              r="9"
              fill={idx === 3 ? "#FFFFFF" : "#16072B"}
              opacity={lineP > idx * 0.25 ? 1 : 0}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

/**
 * Scene 06 (33.05s - 42.45s):
 * Flowing blue/indigo curved SVG paths -> minimalist arrow cursor taps open
 * glowing purple-to-cyan rounded card: "TEAM WORKSPACE"
 * -> 4 lines: Departments & Roles / Channels & Announcements / Kanban Tasks & Files / Orbits Peer Recognition
 * -> zoom-in text reveal: "RUN EVENTS / WITH FULL CONTROL"
 */
export const Scene06PathsWorkspace: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 33.05;
  const pathDraw = easeInOutCubic(prog(lt, 0.0, 2.1));
  const pathFade = 1 - easeInOutCubic(prog(lt, 2.0, 2.75));

  // Cursor arrow slides across and clicks card open
  const cursorIn = easeOutQuart(prog(lt, 2.15, 3.05));
  const cursorMoveX = lerp(980, 190, cursorIn) + lerp(0, 620, easeInOutCubic(prog(lt, 3.25, 4.1)));
  const cursorMoveY = lerp(520, 880, cursorIn) + lerp(0, 460, easeInOutCubic(prog(lt, 3.25, 4.1)));
  const cursorFade = 1 - easeInOutCubic(prog(lt, 4.1, 4.65));

  const cardIn = easeOutBack(prog(lt, 3.3, 4.05), 1.3);
  const cardOut = easeInOutCubic(prog(t, 39.45, 39.95));

  const finalIn = easeOutQuart(prog(t, 39.85, 40.9));

  const lines = [
    "Departments & Roles",
    "Channels & Announcements",
    "Kanban Tasks & Files",
    "Orbits Peer Recognition",
  ];

  const ribbons = [
    { d: "M 40 1980 C 180 1420, 320 1120, 540 820", color: "#311078", w: 18 },
    { d: "M 260 1980 C 420 1560, 240 1200, 540 820", color: "#5221B5", w: 14 },
    { d: "M 540 1980 C 580 1480, 460 1140, 540 820", color: "#1E0A52", w: 20 },
    { d: "M 820 1980 C 700 1520, 880 1160, 540 820", color: "#6D5DFB", w: 16 },
    { d: "M 1040 1980 C 900 1440, 680 1180, 540 820", color: "#818CF8", w: 12 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, #FCF8F5 0%, #ECD5CA 100%)",
        overflow: "hidden",
      }}
    >
      <SquareGridBg lineColor="rgba(255,255,255,0.45)" size={86} />

      {/* Flowing Merging Paths */}
      {pathFade > 0.01 && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: pathFade }}
        >
          {ribbons.map((rb, i) => (
            <path
              key={i}
              d={rb.d}
              fill="none"
              stroke={rb.color}
              strokeWidth={rb.w}
              strokeLinecap="round"
              strokeDasharray="1650"
              strokeDashoffset={1650 * (1 - pathDraw)}
            />
          ))}
        </svg>
      )}

      {/* Glowing Purple-to-Cyan Team Workspace Card */}
      {t >= 36.25 && t < 40.1 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 820,
            height: 820,
            borderRadius: 68,
            transform: `translate(-50%, -50%) scale(${Math.max(0.01, cardIn * (1 - cardOut * 0.2))})`,
            opacity: clamp01(cardIn) * (1 - cardOut),
            background:
              "radial-gradient(circle at 20% 20%, #8B5CF6 0%, #5B21B6 48%, #4C1D95 70%, #5EEAD4 125%)",
            boxShadow:
              "0 40px 100px rgba(72,22,160,0.34), inset 0 2px 16px rgba(255,255,255,0.4)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 64,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: FONT_DISPLAY,
              fontSize: 74,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
              marginBottom: 44,
            }}
          >
            TEAM WORKSPACE
            <Sparkles size={52} color="#FFFFFF" />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {lines.map((line, i) => {
              const lp = easeOutCubic(
                prog(t, 37.3 + i * 0.28, 37.8 + i * 0.28)
              );
              return (
                <div
                  key={line}
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 44,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.96)",
                    opacity: lp,
                    transform: `translateY(${lerp(22, 0, lp)}px)`,
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Minimalist Geometric Arrow Cursor */}
      {t >= 35.1 && t <= 38.0 && (
        <svg
          width="110"
          height="110"
          viewBox="0 0 110 110"
          style={{
            position: "absolute",
            left: cursorMoveX,
            top: cursorMoveY,
            transform: "translate(-50%, -50%) rotate(-45deg)",
            opacity: cursorFade,
            pointerEvents: "none",
          }}
        >
          <path
            d="M 55 18 L 55 92 M 55 18 L 26 48 M 55 18 L 84 48"
            fill="none"
            stroke="#1F0A42"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* Zoom-in Reveal: "RUN EVENTS / WITH FULL CONTROL" */}
      {t >= 39.75 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #FCFAF8 0%, #F5EFEA 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 70px",
            textAlign: "center",
            opacity: easeOutCubic(prog(t, 39.75, 40.25)),
          }}
        >
          <div
            style={{
              transform: `scale(${lerp(0.68, 1.0, finalIn)})`,
              opacity: finalIn,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "#6B21D9",
                marginBottom: 14,
              }}
            >
              RUN EVENTS
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 108,
                lineHeight: 0.98,
                letterSpacing: "0.02em",
                color: "#431094",
              }}
            >
              WITH FULL CONTROL
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Scene 07 (42.45s - 48.10s):
 * Deep purple backdrop.
 * "TIMELINE-BASED / MULTI-ROUND EVENTS"
 * 4 outlined capsule pills slide in while a flowing translucent blue ribbon sweeps behind.
 * Morphs into "Run / SEAMLESS / EVENTS" with yellow curved corner accents.
 */
export const Scene07MultiRound: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 42.45;
  const headIn = easeOutQuart(prog(lt, 0.0, 0.65));
  const phase1Out = easeInOutCubic(prog(t, 46.45, 46.95));
  const phase2In = easeOutQuart(prog(t, 46.75, 47.35));
  const ribbonP = easeInOutCubic(prog(t, 45.2, 47.2));

  const pills = [
    "Custom Form & Quiz",
    "Stage Schedules",
    "Judge Scoring Rubrics",
    "Auto Round Alerts",
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(160deg, #6C22DB 0%, #4E14AD 55%, #340878 100%)",
        overflow: "hidden",
      }}
    >
      {/* Sweeping Translucent Blue Curved Ribbon */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M -100 1120 C 160 880, 420 1320, 680 960 S 1020 640, 1220 920"
          fill="none"
          stroke="rgba(96, 165, 250, 0.42)"
          strokeWidth="92"
          strokeLinecap="round"
          strokeDasharray="1900"
          strokeDashoffset={1900 * (1 - ribbonP)}
        />
      </svg>

      {/* Yellow Corner Arcs (phase 2 accent) */}
      <div
        style={{
          position: "absolute",
          right: -130,
          top: -120,
          width: 340,
          height: 340,
          borderRadius: "50%",
          border: "54px solid #FDE047",
          opacity: phase2In,
          transform: `scale(${lerp(0.6, 1, phase2In)})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -130,
          bottom: -120,
          width: 360,
          height: 360,
          borderRadius: "50%",
          border: "54px solid #FDE047",
          opacity: phase2In,
          transform: `scale(${lerp(0.6, 1, phase2In)})`,
        }}
      />

      {/* Phase 1: Headline + 4 Outlined Pills */}
      {t < 47.05 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 80px",
            opacity: 1 - phase1Out,
            transform: `translateY(${-phase1Out * 60}px)`,
          }}
        >
          <div
            style={{
              textAlign: "center",
              opacity: headIn,
              transform: `translateY(${lerp(42, 0, headIn)}px)`,
              marginBottom: 72,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "rgba(255,255,255,0.88)",
                marginBottom: 12,
              }}
            >
              TIMELINE-BASED
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 102,
                lineHeight: 0.98,
                color: "#FFFFFF",
                letterSpacing: "0.02em",
              }}
            >
              MULTI-ROUND
              <br />
              EVENTS
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 32,
              width: "100%",
              maxWidth: 740,
            }}
          >
            {pills.map((label, i) => {
              const pp = easeOutBack(
                prog(t, 43.75 + i * 0.25, 44.3 + i * 0.25),
                1.2
              );
              return (
                <div
                  key={label}
                  style={{
                    borderRadius: 999,
                    border: "2.5px solid rgba(255,255,255,0.58)",
                    padding: "28px 46px",
                    textAlign: "center",
                    fontFamily: FONT_SANS,
                    fontSize: 40,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(10px)",
                    opacity: clamp01(pp),
                    transform: `translateY(${lerp(40, 0, pp)}px)`,
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Phase 2: "Run / SEAMLESS / EVENTS" */}
      {t >= 46.7 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            opacity: phase2In,
            transform: `scale(${lerp(0.84, 1, phase2In)})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 58,
              fontWeight: 700,
              color: "rgba(255,255,255,0.92)",
              marginBottom: 8,
            }}
          >
            Run
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 146,
              lineHeight: 0.94,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
            }}
          >
            SEAMLESS
            <br />
            EVENTS
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Scene 08 (48.10s - 51.85s):
 * Soft lavender-white studio backdrop with tilted 3D phone.
 * White card slides out: "SMART / EVENT PAYMENTS"
 * + 4 angled white pills drop along phone:
 *   Paid Event Tickets / Payment Tracking / Fee & Refund Status / Digital Receipts
 * -> retract -> phone centers showing "Complete / Transparency".
 */
export const Scene08PaymentsPhone: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 48.1;
  const phoneIn = easeOutQuart(prog(lt, 0.0, 0.6));
  const cardIn = easeOutBack(prog(lt, 0.25, 0.85), 1.25);
  const retract = easeInOutCubic(prog(t, 50.45, 50.95));
  const transpIn = easeOutCubic(prog(t, 50.75, 51.25));

  const rotY = lerp(-24, 0, retract);
  const rotZ = lerp(-2, 0, retract);

  const items = [
    "Paid Event Tickets",
    "Payment Tracking",
    "Fee & Refund Status",
    "Digital Receipts",
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(155deg, #F5F2FB 0%, #DFD5F5 100%)",
        overflow: "hidden",
      }}
    >
      {/* Translucent Floating Studio Rings */}
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 260,
          width: 460,
          height: 460,
          borderRadius: "50%",
          border: "42px solid rgba(255,255,255,0.6)",
          filter: "blur(3px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -140,
          bottom: 180,
          width: 520,
          height: 520,
          borderRadius: "50%",
          border: "48px solid rgba(255,255,255,0.55)",
          filter: "blur(4px)",
        }}
      />

      {/* Tilted 3D Phone */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) perspective(1800px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${lerp(0.86, 1.0, phoneIn)})`,
        }}
      >
        <PhoneMockup width={600} height={1220}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(165deg, #8B2CF5 0%, #6312CE 55%, #430B9C 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              textAlign: "center",
            }}
          >
            {/* Subtle yellow curved stripe */}
            <div
              style={{
                position: "absolute",
                right: -120,
                top: -80,
                width: 300,
                height: 300,
                borderRadius: "50%",
                border: "44px solid rgba(253,224,71,0.92)",
                opacity: 1 - transpIn * 0.7,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: -140,
                bottom: -80,
                width: 340,
                height: 340,
                borderRadius: "50%",
                border: "44px solid rgba(253,224,71,0.92)",
                opacity: 1 - transpIn * 0.7,
              }}
            />

            {/* "Complete / Transparency" */}
            <div
              style={{
                opacity: transpIn,
                transform: `scale(${lerp(0.85, 1, transpIn)})`,
                position: "relative",
                zIndex: 5,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 40,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.88)",
                  marginBottom: 8,
                }}
              >
                Complete
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 66,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                Transparency
              </div>
            </div>
          </div>
        </PhoneMockup>
      </div>

      {/* Sliding White Header Card + 4 Angled Pills */}
      {retract < 0.99 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 630,
            transform: `translate(-50%, 0) translateX(${lerp(-420, 0, Math.min(1, cardIn)) - retract * 980}px)`,
            opacity: clamp01(cardIn) * (1 - retract),
            width: 820,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            zIndex: 10,
          }}
        >
          {/* Main White Card */}
          <div
            style={{
              width: "100%",
              padding: "40px 44px",
              borderRadius: 34,
              background: "linear-gradient(180deg, #FFFFFF 0%, #F4EFFC 100%)",
              boxShadow: "0 26px 70px rgba(45,10,95,0.28)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 700,
                color: "#5B14B8",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              SMART
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 68,
                color: "#2E1547",
                letterSpacing: "0.015em",
                lineHeight: 1.0,
              }}
            >
              EVENT PAYMENTS
            </div>
          </div>

          {/* 4 Stacked Angled Pill Tags */}
          <div
            style={{
              width: "84%",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              transform: "rotate(-6deg)",
              marginTop: 18,
            }}
          >
            {items.map((label, i) => {
              const pp = easeOutBack(
                prog(t, 48.65 + i * 0.24, 49.15 + i * 0.24),
                1.3
              );
              return (
                <div
                  key={label}
                  style={{
                    background: "linear-gradient(180deg, #FFFFFF 0%, #F6F2FE 100%)",
                    borderRadius: 999,
                    padding: "22px 40px",
                    textAlign: "center",
                    fontFamily: FONT_BODY,
                    fontSize: 36,
                    fontWeight: 800,
                    color: "#2E1547",
                    boxShadow: "0 18px 36px rgba(45,10,95,0.25)",
                    opacity: clamp01(pp),
                    transform: `translateY(${lerp(36, 0, pp)}px)`,
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
