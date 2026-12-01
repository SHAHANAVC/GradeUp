import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const leadPayloadSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  institution: z.string().trim().optional(),
  courseInterest: z.string().trim().optional(),
  message: z.string().trim().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Consent is required",
  }),
  source: z.string().trim().default("Website"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const lead = parsed.data;
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipient = process.env.LEAD_RECIPIENT_EMAIL || "admissions@gradeupmba.in";

    if (smtpHost && smtpUser && smtpPass && smtpHost !== "smtp.example.com") {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT || 587) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"GradeUp Admissions" <${smtpUser}>`,
        to: recipient,
        replyTo: lead.email,
        subject: `New GradeUp Lead: ${lead.fullName} (${lead.source})`,
        text: [
          `Name: ${lead.fullName}`,
          `Email: ${lead.email}`,
          `Mobile: +91 ${lead.mobile}`,
          `Institution: ${lead.institution || "Not specified"}`,
          `Course Interest: ${lead.courseInterest || "Not specified"}`,
          `Source Page: ${lead.source}`,
          `Message: ${lead.message || "N/A"}`,
          `Consent Given: Yes`,
          `Submitted At: ${new Date().toISOString()}`,
        ].join("\n"),
      });
    } else {
      // Development / placeholder fallback when SMTP credentials are not configured
      console.info("[GradeUp Lead Captured]", {
        fullName: lead.fullName,
        email: lead.email,
        mobile: `+91 ${lead.mobile}`,
        institution: lead.institution,
        courseInterest: lead.courseInterest,
        source: lead.source,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Our senior admissions counsellor will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GradeUp Lead API Error]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to submit your enquiry right now. Please try again or reach us on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
