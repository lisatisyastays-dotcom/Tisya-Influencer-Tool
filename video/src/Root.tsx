import "./index.css";
import { MyComposition } from "./Composition";
import { Apartment3BHKComposition } from "./Apartment3BHKReel";
import { LongWeekendReelComposition } from "./LongWeekendReel";
import { PropertyWalkthroughComposition } from "./PropertyWalkthrough";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Apartment3BHKComposition />
      <PropertyWalkthroughComposition />
      <LongWeekendReelComposition />
      <MyComposition />
    </>
  );
};
