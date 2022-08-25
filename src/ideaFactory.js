import {
  signalThemes,
  aiPersonas,
  stackChoices,
  habitCadence
} from "./seedData.js";
import { deploymentModes } from "../configs/deploymentModes.js";

// Quick helper so the generator can stay textual even without heavy libs.
const pick = (candidates) => candidates[Math.floor(Math.random() * candidates.length)];

export const expressIdea = (options = {}) => {
  const theme = options.theme ?? pick(signalThemes);
  const persona = options.persona ?? pick(aiPersonas);

  const stack = options.stack ?? pick(stackChoices);
  const cadence = options.cadence ?? pick(habitCadence);
  const deployment = options.deployment ?? pick(deploymentModes);

  const signalFocus = `SignalForge pairs the ${theme.label} feel with ${persona.handle} as the storyteller.`;
  const stackPitch = `Build stack: ${stack} so deployments stay lean.`;
  const commitTone = `${persona.handle} stays ${persona.tone} and ${persona.focus}`;

  const narrative = [
    `Brief: ${theme.description}`,
    signalFocus,
    stackPitch,
    `Habit: ${cadence}`,
    `Deployment frame: ${deployment.name} (${deployment.note})`,
    commitTone
  ];

  return {
    theme,
    persona,
    stack,
    deployment,
    cadence,
    summary: narrative.join(" \n"),
    ideaId: `sig-${Date.now().toString(36)}`
  };
};
