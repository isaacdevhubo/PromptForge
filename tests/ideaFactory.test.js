import { expressIdea } from "../src/ideaFactory.js";

const idea = expressIdea();

if (!idea.summary.includes("Brief:")) {
  throw new Error("Idea summary missing Brief section");
}

if (!idea.stack) {
  throw new Error("Stack information did not propagate");
}

console.log("ideaFactory test passes: summary and stack are present");
