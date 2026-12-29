import React from "react";
import { Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Scene01Opening,
  Scene02GridPills,
  Scene03FeatureWall,
  Scene04CubeDashboard,
} from "./Part1Scenes";
import {
  Scene05OrganizedTimeline,
  Scene06PathsWorkspace,
  Scene07MultiRound,
  Scene08PaymentsPhone,
} from "./Part2Scenes";
import {
  Scene09MintTickets,
  Scene10SlateTrio,
  Scene11NeverAlone,
} from "./Part3Scenes";
import {
  Scene12RoyalCoin,
  Scene13Taglines,
  Scene14FinaleCard,
} from "./Part4Scenes";

/**
 * Orbix Club Section Promotional Instagram Reel (9:16, 1080x1920, 60fps, 86.92s)
 * Matches the exact scene pacing, transitions, and visual rhythm of the reference reel
 * while rebranding 100% of content, messaging, and iconography to Orbix Club OS.
 */
export const ClubReelComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("audio/club_reel_audio.mp3")} volume={1.0} />

      {t < 7.52 && <Scene01Opening t={t} />}
      {t >= 7.45 && t < 12.82 && <Scene02GridPills t={t} />}
      {t >= 12.8 && t < 26.23 && <Scene03FeatureWall t={t} />}
      {t >= 26.23 && t < 30.25 && <Scene04CubeDashboard t={t} />}
      {t >= 30.25 && t < 33.05 && <Scene05OrganizedTimeline t={t} />}
      {t >= 33.05 && t < 42.45 && <Scene06PathsWorkspace t={t} />}
      {t >= 42.45 && t < 48.1 && <Scene07MultiRound t={t} />}
      {t >= 48.1 && t < 51.85 && <Scene08PaymentsPhone t={t} />}
      {t >= 51.85 && t < 55.65 && <Scene09MintTickets t={t} />}
      {t >= 55.65 && t < 60.6 && <Scene10SlateTrio t={t} />}
      {t >= 60.6 && t < 66.8 && <Scene11NeverAlone t={t} />}
      {t >= 66.8 && t < 74.0 && <Scene12RoyalCoin t={t} />}
      {t >= 74.0 && t < 79.9 && <Scene13Taglines t={t} />}
      {t >= 79.9 && <Scene14FinaleCard t={t} />}
    </div>
  );
};
