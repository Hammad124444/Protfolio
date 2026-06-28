import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

/**
 * Contact API route — placeholder for email integration.
 *
 * Integrate with your preferred email service:
 * - Resend: https://resend.com/docs/send-with-nextjs
 * - SendGrid: https://docs.sendgrid.com/for-developers/sending-email
 * - Nodemailer: https://nodemailer.com/
 *
 * Required env vars (example for Resend):
 * RESEND_API_KEY=re_xxxx
 * CONTACT_EMAIL=your@email.com
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten() },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = result.data;

    // TODO: Replace with actual email sending logic
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Portfolio <onboarding@resend.dev>',
    //   to: process.env.CONTACT_EMAIL!,
    //   subject: `[Portfolio] ${subject}`,
    //   replyTo: email,
    //   html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`,
    // });

    console.log("Contact form submission:", { name, email, subject, message });

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
