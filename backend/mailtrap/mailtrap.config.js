import { MailtrapClient, MailtrapTransport } from "mailtrap";
import dotenv from "dotenv";
// import Nodemailer from "nodemailer";

dotenv.config();

export const mailtrapClient = new MailtrapClient({
	// endpoint: process.env.MAILTRAP_ENDPOINT,
	token: process.env.MAILTRAP_DEMO_DOMAIN_TOKEN,
});

// export const transport = Nodemailer.createTransport(
//   MailtrapTransport({
//     token: MAILTRAP_API_TOKEN,
//     sandbox: true,
//     testInboxId: 4284865,
//   })
// );


export const sender = {
	email: "hello@demomailtrap.co",
	name: "Auth Agent",
};
