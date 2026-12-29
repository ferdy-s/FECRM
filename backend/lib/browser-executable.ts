import { existsSync } from "node:fs";
import path from "node:path";

type Environment = Record<string, string | undefined>;

export function findWindowsBrowserExecutable(
  env: Environment = process.env,
  exists: (filePath: string) => boolean = existsSync,
) {
  const candidates = [
    env.CHROME_EXECUTABLE_PATH,
    env.LOCALAPPDATA &&
      path.join(
        env.LOCALAPPDATA,
        "Google",
        "Chrome",
        "Application",
        "chrome.exe",
      ),
    env.PROGRAMFILES &&
      path.join(
        env.PROGRAMFILES,
        "Google",
        "Chrome",
        "Application",
        "chrome.exe",
      ),
    env["PROGRAMFILES(X86)"] &&
      path.join(
        env["PROGRAMFILES(X86)"],
        "Google",
        "Chrome",
        "Application",
        "chrome.exe",
      ),
    env.PROGRAMFILES &&
      path.join(
        env.PROGRAMFILES,
        "Microsoft",
        "Edge",
        "Application",
        "msedge.exe",
      ),
    env["PROGRAMFILES(X86)"] &&
      path.join(
        env["PROGRAMFILES(X86)"],
        "Microsoft",
        "Edge",
        "Application",
        "msedge.exe",
      ),
  ].filter((candidate): candidate is string => Boolean(candidate));

  return candidates.find(exists) ?? null;
}
