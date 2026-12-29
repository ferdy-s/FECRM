import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

import { findWindowsBrowserExecutable } from "@/lib/browser-executable";
import { invoiceBreakdownService } from "./invoice-breakdown.service";
import { invoiceTemplateService } from "./invoice-template.service";

async function getBrowserLaunchOptions() {
  if (process.platform === "win32") {
    const executablePath = findWindowsBrowserExecutable();
    if (!executablePath) {
      throw new Error(
        "Chrome or Edge was not found. Set CHROME_EXECUTABLE_PATH to its executable.",
      );
    }

    return {
      executablePath,
      args: ["--no-first-run", "--no-default-browser-check"],
      headless: true as const,
    };
  }

  return {
    executablePath: await chromium.executablePath(),
    args: chromium.args,
    headless: true as const,
  };
}

export const invoicePdfService = {
  async generate(invoiceId: string): Promise<Buffer> {
    console.log("========== PDF GENERATION ==========");
    console.log("Invoice:", invoiceId);
    console.log("Node:", process.version);
    console.log("Platform:", process.platform);
    console.log("Arch:", process.arch);

    const invoice =
      await invoiceBreakdownService.detail(invoiceId);

    console.log("Invoice data loaded");

    const html =
      await invoiceTemplateService.render(invoice);

    console.log("Invoice HTML generated");

    const browserOptions = await getBrowserLaunchOptions();
    const browser = await puppeteer.launch(browserOptions);

    try {
      const page = await browser.newPage();

      await page.setViewport({
        width: 1280,
        height: 900,
      });

      await page.setContent(html, {
        waitUntil: "load",
      });

      await page.waitForNetworkIdle({
        idleTime: 500,
        timeout: 10000,
      });

      await page.emulateMediaType("screen");

      const pdf =
        await page.pdf({
          format: "A4",
          printBackground: true,
          preferCSSPageSize: true,
          margin: {
            top: "10mm",
            right: "10mm",
            bottom: "10mm",
            left: "10mm",
          },
        });

      console.log("PDF generated successfully");

      return Buffer.from(pdf);
    } catch (error) {
      console.error("PDF generation failed:");
      console.error(error);
      throw error;
    } finally {
      await browser.close();
    }
  },
};
