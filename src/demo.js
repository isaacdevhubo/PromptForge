import { expressIdea } from "./ideaFactory.js";

const idea = expressIdea();

console.log("SignalForge demo output covers the same brief the CLI would show:");
console.log(idea.summary);
