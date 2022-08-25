export const deploymentModes = [
  {
    name: "devcontainer playground",
    note: "Spin up a VS Code remote container so the idea stays isolated from main desk tools."
  },
  {
    name: "Serverless agent",
    note: "Front-load a single Cloudflare Worker that collects websockets, then dial back to log-only."
  },
  {
    name: "Desktop daemon",
    note: "Package a small Electron window with a terminal-driven daily log."
  },
  {
    name: "edge sync snapshot",
    note: "Writes to a tiny Supabase table so I can replay what the AI assistant suggested."
  }
];
