const express = require("express");
const myEmail = require("@sendgrid/mail");
require("dotenv").config();

const app = express();
app.use(express.json());

myEmail.setApiKey(process.env.EMAIL_API_KEY);

app.post("/sendemail", async (req, res) => {
    const { to, subject, text } = req.body;

    const msg = {
        to,
        from: "hsourav466@gmail.com",
        subject,
        text,
        html: `<mark>${text}</mark>`
    };

    try {
        await myEmail.send(msg);
        res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error sending email" });
    }
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});