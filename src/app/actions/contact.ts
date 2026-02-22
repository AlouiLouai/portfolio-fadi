"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactEmail(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const projectType = formData.get("projectType") as string
  const date = formData.get("date") as string
  const message = formData.get("message") as string

  if (!name || !email || !message) {
    return { error: "Name, email, and message are required." }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: `${name} <onboarding@resend.dev>`, // Resend requires a verified domain or this default
      to: ["louaialoui1993@gmail.com"],
      subject: `New Inquiry: ${projectType} from ${name}`,
      replyTo: email,
      html: `
        <h1>New Inquiry from ${name}</h1>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Project Type:</strong> ${projectType}</p>
        <p><strong>Preferred Date:</strong> ${date || "Not specified"}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    })

    if (error) {
      return { error: error.message }
    }

    return { success: true }
  } catch (err) {
    console.error("Error sending email:", err)
    return { error: "Failed to send email. Please try again later." }
  }
}
