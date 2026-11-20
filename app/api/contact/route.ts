import { NextResponse } from "next/server"
import { Resend } from "resend"

export async function POST(req: Request) {
  try {
    const { name, email, service, message } = await req.json()

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      typeof service !== "string" ||
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim() ||
      name.length > 150 ||
      email.length > 254 ||
      service.length > 100 ||
      message.length > 10000
    ) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    const { data, error } = await resend.emails.send({
      from: "Stellar Solutions <contact@stellarsolutionsmne.me>",
      to: ["info@stellarsolutionsmne.me"],
      replyTo: email,
      subject: `New Contact Request - ${service || "General"}`,
      text: `
New contact request from Stellar Solutions website

Name: ${name}
Email: ${email}
Service: ${service || "Not specified"}

Message:
${message}
      `,
    })

    if (error) {
      console.error("Resend error:", error)

      return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
    })
  } catch (error) {
    console.error("Contact API error:", error)

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
