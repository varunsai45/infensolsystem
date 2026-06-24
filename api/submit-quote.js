/**
 * Vercel Serverless Function — /api/submit-quote
 *
 * Receives quote form submissions from the client, validates them,
 * and forwards to the Google Sheets Apps Script webhook.
 *
 * Environment variable required:
 *   GOOGLE_SHEETS_WEBHOOK_URL — the Apps Script web app URL
 */

export default async function handler(req, res) {
  // CORS pre-flight
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  const body = req.body;

  // Basic server-side validation (mirrors the Zod schema in quote.functions.ts)
  if (
    typeof body?.name !== "string" || body.name.trim().length < 2 ||
    typeof body?.phone !== "string" || body.phone.trim().length < 7 ||
    typeof body?.email !== "string" || !body.email.includes("@") ||
    typeof body?.message !== "string" || body.message.trim().length < 5
  ) {
    return res.status(400).json({ ok: false, error: "validation_failed" });
  }

  // Honeypot — silently accept bots
  if (body.company) {
    return res.status(200).json({ ok: true });
  }

  const timestamp = new Date().toISOString();
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  // Server-side logging (visible in Vercel Function logs)
  console.log("[quote] new lead", {
    name: body.name.trim(),
    phone: body.phone.trim(),
    email: body.email.trim(),
    timestamp,
  });

  if (!webhook) {
    console.error("[quote] GOOGLE_SHEETS_WEBHOOK_URL is not configured");
    return res.status(200).json({ ok: false, error: "submission_unconfigured" });
  }

  try {
    const webhookRes = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: body.name.trim(),
        phone: body.phone.trim(),
        email: body.email.trim(),
        message: body.message.trim(),
        timestamp,
      }),
    });

    if (!webhookRes.ok) {
      const text = await webhookRes.text().catch(() => "");
      console.error("[quote] webhook failed", webhookRes.status, text.slice(0, 300));
      return res.status(200).json({ ok: false, error: "submission_failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("[quote] webhook error", err);
    return res.status(200).json({ ok: false, error: "submission_failed" });
  }
}
