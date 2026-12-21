// Walkthrough clip playlist.
//
// Drop incoming clips into video/public/clips/ and add one entry per clip
// below, in the order they should appear. Clips arrive in batches of 5 —
// just append new entries to the end of this array each time a batch lands.
//
// - src: filename inside public/clips/ (staticFile() resolves it)
// - label: short on-screen caption for the room/feature shown in this clip
//   (keep it to 2-3 words — it renders large in the safe zone)
// - durationInFrames: how long this clip plays at 30fps (e.g. 90 = 3s).
//   Trim to the best-looking section of a longer source clip by setting
//   this shorter than the clip's real length.

import type { VoiceoverConfig } from "./components/Voiceover";

export type ClipData = {
  src: string;
  label: string;
  durationInFrames: number;
};

// Voiceover: drop the audio file into video/public/voiceover/ and set src.
// Walkthrough clips are muted, so there is nothing to duck.
export const VOICEOVER: VoiceoverConfig = {
  src: null, // e.g. "walkthrough.mp3"
  startFrame: 30,
  volume: 1,
  clipVolumeUnderVoice: 0,
};

export const INTRO_TITLE = "3 BHK Apartment Tour";
export const OUTRO_CTA = "Book your stay — link in bio";

// Tight ~26s reel cut: one beat per room, bedrooms 1-2-3 in order.
export const clips: ClipData[] = [
  { src: "01-entrance.mp4", label: "Welcome Home", durationInFrames: 90 },
  { src: "02-chandeliers.mp4", label: "Living Area", durationInFrames: 60 },
  { src: "11-dining-area.mp4", label: "Dining Area", durationInFrames: 75 },
  { src: "03-kitchen.mp4", label: "The Kitchen", durationInFrames: 90 },
  { src: "04-master-bedroom.mp4", label: "Bedroom 1 · Master", durationInFrames: 105 },
  { src: "06-washroom-master-bedroom.mp4", label: "Master Ensuite", durationInFrames: 60 },
  { src: "07-bedroom-1.mp4", label: "Bedroom 2", durationInFrames: 90 },
  { src: "09-bedroom-2.mp4", label: "Bedroom 3", durationInFrames: 90 },
  { src: "10-washroom-2.mp4", label: "Ensuite Baths", durationInFrames: 60 },
  { src: "12-pool.mp4", label: "The Pool", durationInFrames: 90 },
];
