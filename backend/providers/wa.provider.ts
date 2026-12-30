import {
  waClient,
  waitUntilReady,
} from "@/lib/whatsapp";

export const waProvider = {
  async send(phone: string, message: string) {
    await waitUntilReady();

    const digits = phone.replace(/\D/g, "");
    const normalized = digits.startsWith("00")
      ? digits.slice(2)
      : digits.startsWith("0")
        ? `62${digits.slice(1)}`
        : digits.startsWith("8")
          ? `62${digits}`
          : digits;

    if (!/^\d{8,15}$/.test(normalized)) {
      throw new Error("Lead phone number is invalid. Use an Indonesian number such as 08xx or +628xx.");
    }
    if (!message.trim()) throw new Error("WhatsApp message cannot be empty.");

    const recipient = await waClient.getNumberId(normalized);
    if (!recipient) {
      throw new Error("This phone number is not registered on WhatsApp.");
    }

    const response = await waClient.sendMessage(
      recipient._serialized,
      message.trim(),
    );

    return {
      externalId:
        response?.id?._serialized ??
        response?.id?.id ??
        crypto.randomUUID(),

      status: "SENT",
    };
  },
};
