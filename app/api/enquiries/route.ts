import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      eventType,
      eventDate,
      guests,
      message,
    } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim(),
        phone: phone ? String(phone).trim() : null,
        eventType: eventType ? String(eventType).trim() : null,
        eventDate: eventDate ? String(eventDate).trim() : null,
        guests: guests ? Number(guests) : null,
        message: message ? String(message).trim() : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        enquiryId: enquiry.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      { error: "Unable to submit enquiry." },
      { status: 500 }
    );
  }
}