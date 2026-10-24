// Scene-side constants kept out of HeroScene so the DOM controls don't pull three.js into the main bundle.
// The visible copy (label, title, muscle, note) is per language and lives in the i18n dictionaries.
export type ExerciseKey = "bicep" | "frontraise" | "squat";

export interface ExerciseConfig {
  key: ExerciseKey;
  actionName: string;
}

export const EXERCISES: ExerciseConfig[] = [
  { key: "bicep", actionName: "BicepCurl" },
  { key: "frontraise", actionName: "FrontRaise" },
  { key: "squat", actionName: "Squat" },
];
