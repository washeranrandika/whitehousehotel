import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { sendThankYouEmail, sendAdminNotificationEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10),
  eventDate: z.string().optional(),
  eventType: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    const submission = await prisma.contactSubmission.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        eventDate: data.eventDate ? new Date(data.eventDate) : undefined,
        eventType: data.eventType,
      },
    });

    // Send thank-you and admin notification emails asynchronously
    try {
      await Promise.all([
        sendThankYouEmail(data),
        sendAdminNotificationEmail(data),
      ]);
    } catch (emailErr) {
      console.error("Failed to send email notification:", emailErr);
    }

    return NextResponse.json({ success: true, id: submission.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("Contact submission error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

