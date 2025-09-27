import { NextResponse } from "next/server"
import { Resend } from 'resend';


export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate the request
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: email,
      to: ['mnizam.anas@gmail.com'],
      subject: `Portfolio Email from ${name}`,
      html: `<p>${message}</p>`,
    });

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in contact form submission:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
