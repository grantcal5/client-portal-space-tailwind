
type Params = { to: string; subject: string; html: string };

export async function sendEmail({ to, subject, html }: Params) {
  if (process.env.RESEND_API_KEY && process.env.NODE_ENV === "production") {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to, subject, html
      })
    });
    if (!res.ok) {
      console.error("Resend error", await res.text());
      throw new Error("Failed to send email via Resend");
    }
    return;
  }
  console.log(`\n[DEV EMAIL] To: ${to}\nSubject: ${subject}\n${html}\n`);
}
