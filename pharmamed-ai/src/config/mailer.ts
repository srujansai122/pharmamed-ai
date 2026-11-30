import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendMail = async (
    to: string,
    subject: string,
    html: string
) => {
    console.log(to);
    const { data, error } = await resend.emails.send({
        from: "PharmaMed <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
    });

    if (error) {
        console.error("Resend error:", error);
        throw new Error(error.message);
    }

    console.log("Email sent:", data?.id);

    return data;
};
