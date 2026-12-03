export async function sendOptionalNotification(params: {
  subject: string;
  text: string;
}) {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL;
  if (!webhookUrl) {
    return { sent: false, reason: "not_configured" as const };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: params.subject,
        text: params.text,
        timestamp: new Date().toISOString(),
      }),
    });
    return { sent: response.ok, reason: response.ok ? "ok" : "webhook_error" };
  } catch {
    return { sent: false, reason: "network_error" as const };
  }
}
