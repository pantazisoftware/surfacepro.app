/**
 * Texts of the roof pitch section (components/site/roof-pitch.tsx). {names} in braces are filled in by the component.
 * Run: flat distance from the gutter to under the ridge. Rise: how far the ridge is above the gutter. Slope: the sloped side.
 * Characters that fit on one line of the smallest phone: run, rise, slope, house 15; footprint 14; flat 8; pitch, footprintFrom and
 * pitchFrom 19; area 38; added 17 besides {area}; squares 26 besides {squares}. The app does not measure the pitch: never imply it.
 */
export const pitchEn = {
  footprint: "Footprint",
  footprintFrom: "Measured in the app",
  pitch: "Pitch",
  pitchFrom: "Added by you",
  flat: "Flat",
  run: "Run",
  rise: "Rise",
  slope: "Slope",
  area: "Real roof area, before waste",
  added: "{area} from the slope",
  squares: "{squares} roofing squares",
  house: "Sample house",
  drawing: "Cross-section of the sample house. Pitch {pitch}, run {run}, rise {rise}, slope {slope}.",
};

export type PitchText = Record<keyof typeof pitchEn, string>;
