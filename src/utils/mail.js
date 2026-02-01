import Mailgen from "mailgen";
import nodemailer from "nodemailer"

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "http://someurl.com:3000/"
        }
    });
    const emailTexual = mailGenerator.generatePlaintext(options.mailgenContent);
    const emailHTML = mailGenerator.generate(options.mailgenContent);

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    });

    const mail = {
        from: "from@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTexual,
        html: emailHTML
    }

    try {
        await transporter.sendMail(mail);
        
    } catch (error) {
        console.error("Email sending failed, please check ENV variables")
        console.error("Error:",error);
    }
    

}

const emailVerificationMailGenerator = (username, emailVerificationUrl) => {
return {
    body: {
        name: username,
        intro: "Welcome to our Project Managment Tool. We are excited to have you on board!",
        action: {
            instructions: "To verify your email please click the following button",
            button: {
                color: "#28c825",
                text: "Verify Email",
                link: emailVerificationUrl
            }
        },
        outro: "If you need help, please reply to this email and we would love to help you :)"
    }
}
}

const forgotPasswordMailGenerator = (username, passwordResetUrl) => {
return {
    body: {
        name: username,
        intro: "We received a request to reset your password. If you did not make this request, please ignore this email.",
        action: {
            instructions: "To reset your password please click the following button",
            button: {
                color: "#28c825",
                text: "Reset Password",
                link: passwordResetUrl
            }
        },
        outro: "If you need help, please reply to this email and we would love to help you :)"
    }
}
}

export {
forgotPasswordMailGenerator, emailVerificationMailGenerator, sendEmail
}