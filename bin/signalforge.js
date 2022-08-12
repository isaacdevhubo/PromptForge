#!/usr/bin/env node
import { expressIdea } from "../src/ideaFactory.js";
import { aiPersonas } from "../src/seedData.js";

const personaArg = process.argv.slice(2).find((item) => item.startsWith("--persona="));
const personaHandle = personaArg?.split("=")[1];

const persona = personaHandle
  ? aiPersonas.find((record) => record.handle.toLowerCase().includes(personaHandle.toLowerCase()))
  : undefined;

const idea = expressIdea({ persona });

console.log("SignalForge quick brief:");
console.log(`  id: ${idea.ideaId}`);
console.log(`  theme: ${idea.theme.label}`);
console.log(`  persona: ${idea.persona.handle}`);
console.log(`  stack: ${idea.stack}`);
console.log(`  cadence: ${idea.cadence}`);
console.log("--- narrative ---");
console.log(idea.summary);
