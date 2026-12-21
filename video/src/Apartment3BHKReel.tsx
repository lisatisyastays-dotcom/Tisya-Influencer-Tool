import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// 3 BHK apartment walkthrough: footage only — no captions, no music.
// Clips live in public/clips-3bhk/. Edit this list to reorder or retime.
// startFrom = seconds into the source clip where the shot begins.
type Shot = { src: string; seconds: number; startFrom?: number };

const FPS = 30;
const FADE_FRAMES = 10;

export const shots: Shot[] = [
  { src: "01-living-area.mp4", seconds: 3 },
  { src: "02-dining.mp4", seconds: 2.5 },
  { src: "03-balcony-lounge.mp4", seconds: 3 },
  { src: "04-kitchen.mp4", seconds: 2.5 },
  { src: "05-bedroom-1.mp4", seconds: 3 },
  { src: "06-washroom-1.mp4", seconds: 2 },
  { src: "07-bedroom-2.mp4", seconds: 3, startFrom: 1 },
  { src: "08-washroom-2.mp4", seconds: 2 },
  { src: "09-bedroom-3.mp4", seconds: 3, startFrom: 1 },
  { src: "10-washroom-3.mp4", seconds: 2 },
  { src: "11-balcony.mp4", seconds: 3, startFrom: 1 },
  { src: "12-view.mp4", seconds: 4, startFrom: 1 },
];

const frames = (s: number) => Math.round(s * FPS);

const calculateMetadata: CalculateMetadataFunction<Record<string, unknown>> = () => ({
  durationInFrames:
    shots.reduce((sum, s) => sum + frames(s.seconds), 0) -
    FADE_FRAMES * (shots.length - 1),
});

const ShotScene: React.FC<{ shot: Shot; zoomOut: boolean }> = ({
  shot,
  zoomOut,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Gentle push-in / pull-out, alternating per shot.
  const scale = interpolate(
    frame,
    [0, durationInFrames],
    zoomOut ? [1.08, 1.0] : [1.0, 1.08],
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <OffthreadVideo
          src={staticFile(`clips-3bhk/${shot.src}`)}
          startFrom={Math.round((shot.startFrom ?? 0) * FPS)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Apartment3BHKReel: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <TransitionSeries>
      {shots.flatMap((shot, i) => [
        ...(i > 0
          ? [
              <TransitionSeries.Transition
                key={`t-${i}`}
                presentation={fade()}
                timing={linearTiming({ durationInFrames: FADE_FRAMES })}
              />,
            ]
          : []),
        <TransitionSeries.Sequence
          key={`s-${i}`}
          durationInFrames={frames(shot.seconds)}
        >
          <ShotScene shot={shot} zoomOut={i % 2 === 1} />
        </TransitionSeries.Sequence>,
      ])}
    </TransitionSeries>
  </AbsoluteFill>
);

export const Apartment3BHKComposition = () => (
  <Composition
    id="Apartment3BHK"
    component={Apartment3BHKReel}
    durationInFrames={frames(3)}
    fps={FPS}
    width={1080}
    height={1920}
    calculateMetadata={calculateMetadata}
  />
);
