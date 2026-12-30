import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { findWindowsBrowserExecutable } from "@/lib/browser-executable";

declare global {
  // eslint-disable-next-line no-var
  var __WA_CLIENT__: Client | undefined;
  // eslint-disable-next-line no-var
  var __WA_INITIALIZED__: boolean | undefined;
  // eslint-disable-next-line no-var
  var __WA_READY__: boolean | undefined;
  // eslint-disable-next-line no-var
  var __WA_READY_PROMISE__: Promise<void> | undefined;
  // eslint-disable-next-line no-var
  var __WA_READY_RESOLVE__: (() => void) | undefined;
  // eslint-disable-next-line no-var
  var __WA_READY_REJECT__: ((error: Error) => void) | undefined;
}

export const waClient = global.__WA_CLIENT__ ?? new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    executablePath: findWindowsBrowserExecutable() ?? undefined,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

global.__WA_CLIENT__ = waClient;

function resetReadinessPromise() {
  global.__WA_READY_PROMISE__ = new Promise<void>((resolve, reject) => {
    global.__WA_READY_RESOLVE__ = resolve;
    global.__WA_READY_REJECT__ = reject;
  });
  // Initialization can fail before a request is waiting for the client.
  void global.__WA_READY_PROMISE__.catch(() => undefined);
}

if (!global.__WA_READY_PROMISE__) resetReadinessPromise();
global.__WA_READY__ ??= Boolean(waClient.info);

function startWhatsAppClient() {
  if (global.__WA_INITIALIZED__ || global.__WA_READY__) return;

  global.__WA_INITIALIZED__ = true;
  void waClient.initialize().catch((error: unknown) => {
    global.__WA_INITIALIZED__ = false;
    const reason = error instanceof Error ? error.message : "Unknown browser startup error";
    global.__WA_READY_REJECT__?.(new Error(`WhatsApp browser failed to start: ${reason}`));
    console.error("WA Initialize Error", error);
    resetReadinessPromise();
  });
}

waClient.removeAllListeners();

waClient.on("qr", (qr) => {
  console.log("\n==============================");
  console.log("SCAN QR WHATSAPP");
  console.log("==============================");
  qrcode.generate(qr, { small: true });
});

waClient.on("authenticated", () => {
  console.log("WhatsApp authenticated");
});

waClient.on("auth_failure", (message) => {
  console.error("WhatsApp authentication failed", message);
  global.__WA_READY__ = false;
  global.__WA_INITIALIZED__ = false;
  global.__WA_READY_REJECT__?.(
    new Error("WhatsApp authentication failed. Reconnect the account from the backend terminal."),
  );
  resetReadinessPromise();
});

waClient.on("loading_screen", (percent, message) => {
  console.log(`WhatsApp loading ${percent}% - ${message}`);
});

waClient.on("ready", () => {
  console.log("WhatsApp client ready");
  global.__WA_READY__ = true;
  global.__WA_READY_RESOLVE__?.();
});

waClient.on("disconnected", (reason) => {
  console.error("WhatsApp disconnected", reason);
  global.__WA_READY__ = false;
  global.__WA_INITIALIZED__ = false;
  resetReadinessPromise();
});

startWhatsAppClient();

export async function waitUntilReady() {
  if (global.__WA_READY__) return;

  startWhatsAppClient();
  const readyPromise = global.__WA_READY_PROMISE__!;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  try {
    await Promise.race([
      readyPromise,
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error("WhatsApp is not connected. Scan the QR code in the backend terminal and try again.")),
          60_000,
        );
      }),
    ]);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}
