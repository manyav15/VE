import React from "react";
import {
  QrCode,
  Award,
  CalendarClock,
  Ticket,
  Megaphone,
  Users,
  Globe,
  CreditCard,
} from "lucide-react";
import { OrbixLogo } from "../components/OrbixLogo";
import {
  COLORS,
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
import {
  AppIconTile,
  GlassPill,
  OrbixLockup,
  PhoneMockup,
  SquareGridBg,
} from "./Shared";

/**
 * Scene 01 (0.00s - 7.50s):
 * Floating app icons + "The FUTURE / Of CAMPUS CLUBS" + purple swoosh ribbon
 * -> Phone rises with glowing violet aurora + "IS NOW IN YOUR HANDS"
 * -> Solid purple screen + OrbixLogo reveal + wordmark & tagline.
 */
export const Scene01Opening: React.FC<{ t: number }> = ({ t }) => {
  const isPhase2 = t >= 1.72;
  const swooshP = easeOutCubic(prog(t, 0.72, 1.55));
  const title1Out = easeInOutCubic(prog(t, 1.62, 1.9));
  const title2In = easeOutQuart(prog(t, 1.72, 2.25));
  const title2Out = easeInOutCubic(prog(t, 3.0, 3.35));

  const phoneRise = easeOutQuart(prog(t, 3.05, 4.15));
  const phoneShrink = easeInOutCubic(prog(t, 4.15, 5.15));
  const phoneScale = lerp(1.18, 0.94, phoneShrink);
  const phoneY = lerp(1360, 120, phoneRise) + lerp(0, 75, phoneShrink);

  const handsIn = easeOutQuart(prog(t, 3.65, 4.35));
  const handsLift = easeInOutCubic(prog(t, 4.35, 5.0));

  const screenSolidP = easeInOutCubic(prog(t, 4.95, 5.5));
  const logoDrawP = easeOutBack(prog(t, 5.2, 6.05), 1.45);
  const wordmarkIn = easeOutCubic(prog(t, 5.95, 6.55));

  // Exit zoom directly into Scene 02 purple grid
  const zoomExit = easeInOutCubic(prog(t, 7.15, 7.55));
  const overallScale = lerp(1, 3.4, zoomExit);

  const floatingIcons = [
    { icon: <QrCode size={58} strokeWidth={2.2} />, accent: "#E11D48", x: 140, y: 290, rot: -8, d: 0.0, size: 136 },
    { icon: <Ticket size={58} strokeWidth={2.2} />, accent: "#10B981", x: 925, y: 170, rot: 10, d: 0.1, size: 130 },
    { icon: <Award size={56} strokeWidth={2.2} />, accent: "#F59E0B", x: 780, y: 1195, rot: -6, d: 0.15, size: 120 },
    { icon: <CalendarClock size={58} strokeWidth={2.2} />, accent: "#7C3AED", x: 950, y: 1120, rot: 12, d: 0.2, size: 132 },
    { icon: <Users size={56} strokeWidth={2.2} />, accent: "#4F46E5", x: 165, y: 1490, rot: 7, d: 0.05, size: 132 },
    { icon: <Globe size={56} strokeWidth={2.2} />, accent: "#0EA5E9", x: 890, y: 1610, rot: -9, d: 0.25, size: 124 },
    { icon: <Megaphone size={54} strokeWidth={2.2} />, accent: "#EC4899", x: 155, y: 710, rot: -12, d: 0.3, size: 118 },
    { icon: <CreditCard size={54} strokeWidth={2.2} />, accent: "#6D28D9", x: 740, y: 470, rot: 8, d: 0.18, size: 116 },
  ];

  const iconsFade = 1 - easeInOutCubic(prog(t, 3.6, 4.7));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#FAF9FD",
        overflow: "hidden",
        transform: `scale(${overallScale})`,
        transformOrigin: "50% 56%",
      }}
    >
      {/* Subtle Ambient Corner Wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 80% 15%, rgba(168,85,247,0.12), transparent 45%), radial-gradient(circle at 18% 82%, rgba(236,72,153,0.1), transparent 48%)",
        }}
      />

      {/* Floating App Icon Tiles */}
      {iconsFade > 0.01 &&
        floatingIcons.map((item, idx) => {
          const driftX = Math.sin(t * 1.3 + idx * 1.4) * 18;
          const driftY = Math.cos(t * 1.15 + idx * 1.1) * 26 - t * 24 * (idx % 2 === 0 ? 1 : -0.7);
          const pop = easeOutBack(prog(t, item.d, item.d + 0.55));
          return (
            <AppIconTile
              key={idx}
              icon={item.icon}
              accent={item.accent}
              size={item.size}
              x={item.x + driftX}
              y={item.y + driftY}
              rot={item.rot + Math.sin(t * 0.9 + idx) * 4}
              blur={idx % 3 === 1 ? 1.5 : 0}
              opacity={iconsFade * Math.min(1, pop)}
              scale={0.7 + pop * 0.3}
            />
          );
        })}

      {/* Purple Sweeping Ribbon Swoosh below "The FUTURE" */}
      {t >= 0.65 && t <= 2.2 && (
        <svg
          width="1080"
          height="240"
          viewBox="0 0 1080 240"
          style={{
            position: "absolute",
            left: 0,
            top: 985,
            opacity: 1 - easeInOutCubic(prog(t, 1.55, 2.05)),
          }}
        >
          <path
            d="M -60 95 Q 260 190 590 105 T 1140 55"
            fill="none"
            stroke="#7C1CF0"
            strokeWidth="42"
            strokeLinecap="round"
            strokeDasharray="1350"
            strokeDashoffset={1350 * (1 - swooshP)}
          />
          <path
            d="M -60 132 Q 260 222 610 135 T 1140 88"
            fill="none"
            stroke="#A855F7"
            strokeWidth="15"
            strokeLinecap="round"
            strokeDasharray="1350"
            strokeDashoffset={1350 * (1 - clampP(swooshP * 1.05))}
            opacity={0.7}
          />
        </svg>
      )}

      {/* Headline 1: "The FUTURE" */}
      {!isPhase2 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: easeOutCubic(prog(t, 0.0, 0.35)) * (1 - title1Out),
            transform: `translateY(${lerp(36, 0, easeOutQuart(prog(t, 0.0, 0.5))) - title1Out * 40}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 94,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#22103B",
            }}
          >
            The{" "}
            <span
              style={{
                fontWeight: 900,
                background: "linear-gradient(90deg, #6B1ED9 0%, #9333EA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              FUTURE
            </span>
          </div>
        </div>
      )}

      {/* Headline 2: "Of CAMPUS CLUBS" */}
      {isPhase2 && t < 3.45 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 60px",
            textAlign: "center",
            opacity: title2In * (1 - title2Out),
            transform: `translateY(${lerp(56, 0, title2In) - title2Out * 48}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#22103B",
              lineHeight: 1.08,
            }}
          >
            Of{" "}
            <span
              style={{
                fontWeight: 900,
                background: "linear-gradient(90deg, #5B14B8 0%, #A855F7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              CAMPUS CLUBS
            </span>
          </div>
        </div>
      )}

      {/* "IS NOW / IN YOUR HANDS" */}
      {t >= 3.55 && (
        <div
          style={{
            position: "absolute",
            top: lerp(260, 165, handsLift),
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: handsIn * (1 - zoomExit * 1.4),
            transform: `translateY(${lerp(40, 0, handsIn)}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#52169E",
              marginBottom: 8,
            }}
          >
            IS NOW
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 118,
              lineHeight: 0.96,
              letterSpacing: "0.02em",
              color: "#3F0D85",
            }}
          >
            IN YOUR HANDS
          </div>
        </div>
      )}

      {/* Phone Mockup rising + purple screen + OrbixLogo reveal */}
      {t >= 2.95 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 430 + phoneY,
            transform: `translate(-50%, 0) scale(${phoneScale})`,
          }}
        >
          <PhoneMockup width={560} height={1140}>
            {/* Aurora Wallpaper */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 50% 4%, #EDE9FE 0%, #9333EA 28%, #4C1D95 56%, #06030D 82%)",
              }}
            />
            {/* Decorative Ring Reflection */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 440,
                transform: "translateX(-50%)",
                width: 480,
                height: 480,
                borderRadius: "50%",
                border: "2.5px solid rgba(255,255,255,0.4)",
                boxShadow: "0 0 80px rgba(168,85,247,0.7)",
                opacity: 1 - screenSolidP,
              }}
            />

            {/* Solid Rich Purple Brand Screen */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(160deg, #8B2CF5 0%, #6B14D4 52%, #470CA3 100%)",
                opacity: screenSolidP,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 40,
              }}
            >
              <div
                style={{
                  transform: `scale(${Math.max(0.01, logoDrawP)})`,
                  opacity: clampP(logoDrawP * 1.2),
                  filter: "drop-shadow(0 20px 44px rgba(24,0,60,0.42))",
                }}
              >
                <OrbixLogo size={210} color="#FFFFFF" />
              </div>

              <div
                style={{
                  opacity: wordmarkIn,
                  transform: `translateY(${lerp(28, 0, wordmarkIn)}px)`,
                  marginTop: 32,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 82,
                    fontWeight: 900,
                    letterSpacing: "0.08em",
                    color: "#FFFFFF",
                    lineHeight: 1,
                  }}
                >
                  ORBIX
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 28,
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    color: "rgba(255,255,255,0.88)",
                    marginTop: 14,
                  }}
                >
                  Campus Clubs, Unified.
                </div>
              </div>
            </div>
          </PhoneMockup>
        </div>
      )}
    </div>
  );
};

const clampP = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Scene 02 (7.50s - 12.80s):
 * Deep purple blueprint grid background.
 * Glass pill slides: "One Platform" -> "ENDLESS POSSIBILITIES"
 * -> rises up + 4 frosted glass pills pop in:
 *    Pan-College Events / Pan-Country Events / Pan-Globe Events / Paid & Free Events
 */
export const Scene02GridPills: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 7.5;
  const bgIn = easeOutCubic(prog(t, 7.42, 7.82));

  const pill1In = easeOutQuart(prog(lt, 0.25, 1.0));
  const pill1Out = easeInOutCubic(prog(lt, 1.85, 2.3));

  const titleIn = easeOutQuart(prog(lt, 1.95, 2.55));
  const titleLift = easeInOutCubic(prog(lt, 2.65, 3.2));

  const pills = [
    "Pan-College Events",
    "Pan-Country Events",
    "Pan-Globe Events",
    "Paid & Free Events",
  ];

  // Subtle camera pan to the left like sample's sliding grid
  const panX = lerp(0, -140, easeInOutCubic(prog(lt, 0, 5.3)));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(155deg, #5A15C2 0%, #441098 52%, #2C066B 100%)",
        overflow: "hidden",
        opacity: bgIn,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -200,
          transform: `translateX(${panX}px)`,
        }}
      >
        <SquareGridBg lineColor="rgba(255,255,255,0.16)" size={108} />
      </div>

      {/* Radial spotlight glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          transform: "translate(-50%, -50%)",
          width: 980,
          height: 980,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(168,85,247,0.42) 0%, rgba(168,85,247,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Pill 1: "One Platform" */}
      {lt < 2.5 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) translateX(${lerp(420, 0, pill1In) - pill1Out * 560}px)`,
            opacity: pill1In * (1 - pill1Out),
          }}
        >
          <GlassPill width={720} height={148} fontSize={60}>
            One Platform
          </GlassPill>
        </div>
      )}

      {/* Header Pill: "ENDLESS POSSIBILITIES" */}
      {lt >= 1.9 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: lerp(940, 480, titleLift),
            transform: `translate(-50%, -50%) scale(${lerp(0.88, 1, titleIn)})`,
            opacity: titleIn,
          }}
        >
          <GlassPill
            width={760}
            height={176}
            fontSize={58}
            style={{
              lineHeight: 1.08,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              fontFamily: FONT_SANS,
              fontWeight: 800,
            }}
          >
            <div>
              ENDLESS
              <br />
              POSSIBILITIES
            </div>
          </GlassPill>
        </div>
      )}

      {/* 4 Glass Scope Pills */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 760,
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 32,
          width: 780,
          alignItems: "center",
        }}
      >
        {pills.map((label, i) => {
          const pp = easeOutBack(prog(lt, 2.85 + i * 0.24, 3.45 + i * 0.24), 1.35);
          return (
            <div
              key={label}
              style={{
                width: "100%",
                transform: `translateY(${lerp(72, 0, pp)}px) scale(${lerp(0.88, 1, Math.min(1, pp))})`,
                opacity: clampP(pp),
              }}
            >
              <GlassPill width="100%" height={116} fontSize={44}>
                {label}
              </GlassPill>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Scene 03 (12.80s - 26.23s):
 * Translucent sliding pink/peach glass cards + horizontal "EXPLORE FEATURES" banner
 * -> Rose/Lavender gradient + "Match Your CLUB SCALE" + staggered feature lists
 * -> Soft pink rounded card: "AND MORE..."
 */
export const Scene03FeatureWall: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 12.8;
  const slideIn = easeOutCubic(prog(lt, 0, 0.55));
  const bannerScroll = lerp(1100, -1200, prog(lt, 0.25, 4.1));

  // Transition into gradient feature showcase around 16.5s (lt = 3.7)
  const showcaseIn = easeInOutCubic(prog(lt, 3.35, 4.15));

  // Block 1 (17.2s - 21.0s), Block 2 (21.0s - 24.4s)
  const b1In = easeOutQuart(prog(t, 17.3, 18.0));
  const b1Out = easeInOutCubic(prog(t, 20.6, 21.1));
  const b2In = easeOutQuart(prog(t, 21.0, 21.7));
  const b2Out = easeInOutCubic(prog(t, 24.1, 24.55));

  // Final "AND MORE..." pink card (24.4s - 26.23s)
  const moreIn = easeOutBack(prog(t, 24.45, 25.05), 1.4);

  const glassCards = [
    { x: -120, y: 120, w: 620, h: 420, bg: "linear-gradient(135deg, rgba(244,114,182,0.58), rgba(251,146,60,0.28))", speed: 95 },
    { x: 520, y: 240, w: 680, h: 380, bg: "linear-gradient(135deg, rgba(251,146,60,0.48), rgba(244,114,182,0.34))", speed: -115 },
    { x: 80, y: 680, w: 720, h: 460, bg: "linear-gradient(135deg, rgba(244,114,182,0.62), rgba(236,72,153,0.26))", speed: 130 },
    { x: 420, y: 1120, w: 740, h: 440, bg: "linear-gradient(135deg, rgba(217,70,239,0.34), rgba(251,146,60,0.38))", speed: -90 },
    { x: -160, y: 1460, w: 680, h: 420, bg: "linear-gradient(135deg, rgba(251,146,60,0.52), rgba(244,114,182,0.35))", speed: 110 },
  ];

  const blocks1 = [
    {
      heading: "Event Operations",
      items: [
        "• Instant QR Ticket Passes",
        "• Live Camera Check-in Terminal",
        "• Smart Duplicate Detection",
      ],
    },
    {
      heading: "Multi-Round Timelines",
      items: [
        "• Timeline-Based Event Stages",
        "• Screening Quizzes & Branching Forms",
      ],
    },
  ];

  const blocks2 = [
    {
      heading: "Certificates & Trust",
      items: [
        "• Visual Certificate Studio",
        "• Vector PDF & SHA-256 QR Proof",
        "• Instant Student Wallet Delivery",
        "• 5-Stage Verified Club Badge",
      ],
    },
    {
      heading: "Reach & Broadcasts",
      items: [
        "• Campus, National & Global Scope",
        "• Announcements & Auto Emails",
      ],
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#FDF7FB",
        overflow: "hidden",
        opacity: slideIn,
      }}
    >
      {/* Rose to Lavender Full Gradient Backdrop (fades in smoothly) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #E37897 0%, #C67EB7 46%, #9E8FD8 100%)",
          opacity: showcaseIn,
        }}
      />

      {/* Translucent Pink/Peach Sliding Glass Rectangles */}
      {glassCards.map((c, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: c.x + Math.sin(lt * 0.75 + idx) * c.speed + lt * (idx % 2 === 0 ? -45 : 40),
            top: c.y + Math.cos(lt * 0.6 + idx) * 20,
            width: c.w,
            height: c.h,
            borderRadius: 46,
            background: c.bg,
            border: "2px solid rgba(255,255,255,0.45)",
            boxShadow: "0 20px 60px rgba(190,60,120,0.14)",
            backdropFilter: "blur(16px)",
            opacity: lerp(1, 0.25, showcaseIn),
          }}
        />
      ))}

      {/* Horizontal Scrolling Banner: "EXPLORE FEATURES" */}
      {lt < 4.5 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "44%",
            transform: "translateY(-50%)",
            opacity: 1 - easeInOutCubic(prog(lt, 3.6, 4.2)),
          }}
        >
          <div
            style={{
              height: 150,
              background:
                "linear-gradient(90deg, rgba(244,114,182,0.72), rgba(251,146,60,0.78), rgba(244,114,182,0.72))",
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
              borderTop: "2px solid rgba(255,255,255,0.5)",
              borderBottom: "2px solid rgba(255,255,255,0.5)",
            }}
          >
            <div
              style={{
                whiteSpace: "nowrap",
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 82,
                letterSpacing: "0.06em",
                color: "#221036",
                transform: `translateX(${bannerScroll}px)`,
              }}
            >
              EXPLORE FEATURES &nbsp;•&nbsp; EXPLORE FEATURES &nbsp;•&nbsp; EXPLORE FEATURES
            </div>
          </div>
        </div>
      )}

      {/* Feature List Header: "Match Your / CLUB SCALE" */}
      {t >= 16.5 && t < 24.7 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 290,
            textAlign: "center",
            opacity: easeOutQuart(prog(t, 16.55, 17.2)) * (1 - easeInOutCubic(prog(t, 24.2, 24.6))),
            transform: `translateY(${lerp(50, 0, easeOutQuart(prog(t, 16.55, 17.2)))}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 58,
              fontWeight: 700,
              color: "#2E1547",
              letterSpacing: "-0.02em",
            }}
          >
            Match Your
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 94,
              fontWeight: 900,
              color: "#210B38",
              letterSpacing: "-0.025em",
              lineHeight: 1.02,
            }}
          >
            CLUB SCALE
          </div>
        </div>
      )}

      {/* Staggered List Block 1 */}
      {t >= 17.25 && t < 21.2 && (
        <div
          style={{
            position: "absolute",
            left: 88,
            right: 88,
            top: 590,
            opacity: b1In * (1 - b1Out),
            transform: `translateY(${lerp(60, 0, b1In) - b1Out * 50}px)`,
          }}
        >
          {blocks1.map((sec, sIdx) => (
            <div key={sec.heading} style={{ marginBottom: 64 }}>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 54,
                  fontWeight: 800,
                  color: "#210B38",
                  marginBottom: 24,
                  letterSpacing: "-0.015em",
                }}
              >
                {sec.heading}
              </div>
              {sec.items.map((it, idx) => {
                const ip = easeOutCubic(
                  prog(t, 17.6 + sIdx * 1.0 + idx * 0.25, 18.1 + sIdx * 1.0 + idx * 0.25)
                );
                return (
                  <div
                    key={it}
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: 42,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.96)",
                      lineHeight: 1.48,
                      textShadow: "0 2px 12px rgba(45,10,80,0.18)",
                      opacity: ip,
                      transform: `translateX(${lerp(-28, 0, ip)}px)`,
                    }}
                  >
                    {it}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* Staggered List Block 2 */}
      {t >= 20.95 && t < 24.65 && (
        <div
          style={{
            position: "absolute",
            left: 88,
            right: 88,
            top: 590,
            opacity: b2In * (1 - b2Out),
            transform: `translateY(${lerp(60, 0, b2In) - b2Out * 50}px)`,
          }}
        >
          {blocks2.map((sec, sIdx) => (
            <div key={sec.heading} style={{ marginBottom: 64 }}>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 54,
                  fontWeight: 800,
                  color: "#210B38",
                  marginBottom: 24,
                  letterSpacing: "-0.015em",
                }}
              >
                {sec.heading}
              </div>
              {sec.items.map((it, idx) => {
                const ip = easeOutCubic(
                  prog(t, 21.25 + sIdx * 0.95 + idx * 0.22, 21.75 + sIdx * 0.95 + idx * 0.22)
                );
                return (
                  <div
                    key={it}
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: 42,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.96)",
                      lineHeight: 1.48,
                      textShadow: "0 2px 12px rgba(45,10,80,0.18)",
                      opacity: ip,
                      transform: `translateX(${lerp(-28, 0, ip)}px)`,
                    }}
                  >
                    {it}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* "AND MORE..." Rounded Pink Card */}
      {t >= 24.4 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #FDEAF5 0%, #F7DCED 100%)",
            opacity: easeOutCubic(prog(t, 24.4, 24.7)),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 820,
              height: 430,
              borderRadius: 68,
              background: "linear-gradient(135deg, #F589B4 0%, #EB70A6 100%)",
              boxShadow: "0 36px 90px rgba(210,70,130,0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${Math.max(0.01, moreIn)})`,
              opacity: clampP(moreIn),
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 128,
                color: "#2E1547",
                letterSpacing: "0.02em",
              }}
            >
              AND MORE...
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Scene 04 (26.23s - 30.25s):
 * Hard cut into deep magenta-plum backdrop with glowing 3D cube rising/rotating
 * -> transitions onto crisp white canvas with small spinning orange Orbix badge
 * -> Cube unfolds into soft lavender-blue glass square card:
 *    "YOUR COMPLETE / CLUB OS / DASHBOARD" + 6 feature lines.
 */
export const Scene04CubeDashboard: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 26.23;
  const whitePhase = easeInOutCubic(prog(t, 27.1, 27.65));
  const cubeExpand = easeInOutCubic(prog(t, 27.55, 28.25));
  const headIn = easeOutQuart(prog(t, 27.7, 28.3));
  const rotY = lerp(35, 395, easeOutCubic(prog(lt, 0, 1.35)));
  const badgeSpin = lt * 95;

  const features = [
    "Events & Rounds",
    "QR Tickets",
    "Live Check-in",
    "Certificates",
    "Announcements",
    "Team Workspace",
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 45%, #731855 0%, #3E0B33 65%, #1E0419 100%)",
        overflow: "hidden",
      }}
    >
      {/* White Canvas Reveal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F4F1FA 100%)",
          opacity: whitePhase,
        }}
      />

      {/* Vertical Glowing Light Streak Behind 3D Cube */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 120,
          transform: "translateX(-50%)",
          width: 240,
          height: 820,
          background:
            "linear-gradient(180deg, rgba(236,72,153,0) 0%, rgba(236,72,153,0.45) 75%, rgba(168,85,247,0.75) 100%)",
          filter: "blur(46px)",
          opacity: 1 - whitePhase,
        }}
      />

      {/* Small Spinning Orange Badge (like sample starburst at 27s) */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: "50%",
          transform: `translateX(-50%) scale(${easeOutBack(prog(t, 27.1, 27.55))}) rotate(${badgeSpin}deg)`,
          width: 112,
          height: 112,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #FF6B2B 0%, #E14D18 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 14px 30px rgba(225,77,24,0.32)",
          opacity: whitePhase * (1 - easeInOutCubic(prog(t, 27.8, 28.25))),
        }}
      >
        <OrbixLogo size={64} color="#FFFFFF" />
      </div>

      {/* Headline: "YOUR COMPLETE / CLUB OS / DASHBOARD" */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headIn,
          transform: `translateY(${lerp(42, 0, headIn)}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#221036",
            marginBottom: 8,
          }}
        >
          YOUR COMPLETE
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: "#16072B",
          }}
        >
          CLUB OS
          <br />
          DASHBOARD
        </div>
      </div>

      {/* Morphing 3D Cube -> Lavender-Blue Dashboard Card */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: lerp(960, 610, cubeExpand),
          width: lerp(250, 820, cubeExpand),
          height: lerp(250, 860, cubeExpand),
          transform: `translate(-50%, ${lerp(-50, 0, cubeExpand)}%) perspective(1400px) rotateX(${lerp(18, 0, cubeExpand)}deg) rotateY(${lerp(rotY, 0, cubeExpand)}deg)`,
          borderRadius: lerp(22, 24, cubeExpand),
          background:
            "linear-gradient(155deg, #6366F1 0%, #8B7CF6 48%, #B8B5FF 100%)",
          border: `3px solid rgba(30, 12, 70, ${lerp(0.15, 0.9, cubeExpand)})`,
          boxShadow: `0 ${lerp(36, 48, cubeExpand)}px ${lerp(80, 90, cubeExpand)}px rgba(40,12,110,${lerp(0.55, 0.25, cubeExpand)})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          padding: 48,
          overflow: "hidden",
        }}
      >
        {/* Top Highlight Bevel */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: lerp(42, 6, cubeExpand),
            background: "linear-gradient(180deg, rgba(255,255,255,0.65), rgba(255,255,255,0))",
          }}
        />
        {cubeExpand > 0.45 &&
          features.map((label, i) => {
            const fp = easeOutCubic(
              prog(t, 28.05 + i * 0.22, 28.45 + i * 0.22)
            );
            return (
              <div
                key={label}
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 54,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "-0.015em",
                  textShadow: "0 4px 18px rgba(24,0,80,0.28)",
                  opacity: fp,
                  transform: `translateY(${lerp(24, 0, fp)}px)`,
                }}
              >
                {label}
              </div>
            );
          })}
      </div>

      {/* Tiny brand mark footer inside white dashboard scene */}
      {cubeExpand > 0.6 && (
        <div
          style={{
            position: "absolute",
            bottom: 180,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: easeOutCubic(prog(t, 28.7, 29.2)),
          }}
        >
          <OrbixLockup
            direction="row"
            logoSize={44}
            fontSize={36}
            color={COLORS.ink}
            gap={14}
          />
        </div>
      )}
    </div>
  );
};
