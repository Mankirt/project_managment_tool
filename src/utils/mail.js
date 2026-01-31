 import Mailgen from "mailgen";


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
    forgotPasswordMailGenerator, emailVerificationMailGenerator
 }