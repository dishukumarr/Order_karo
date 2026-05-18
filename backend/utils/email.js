import nodemailer from "nodemailer";

import dotenv from "dotenv";
dotenv.config();




const transporter = nodemailer.createTransport({
    service : "gmail",
    port: 465,
    secure : true,
    auth : {
        user: process.env.GMAIL_USER,
        pass:process.env.GMAIL_PASS,
    },
})

export const sendMail = async (to,otp) => {
    try {
          const info = await transporter.sendMail({
    from: process.env.GMAIL_USER,        // sender address
    to: to,                            // list of recipients
    subject: "Reset Your Password",                 // subject line
    html: `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2 style="color: #333;">🔐 OTP Verification</h2>
      
      <p>Hello,</p>
      
      <p>Your One-Time Password (OTP) is:</p>
      
      <h1 style="color: #4CAF50; letter-spacing: 5px;">${otp}</h1>
      
      <p>This OTP is valid for <b>5 minutes</b>. Please do not share it with anyone.</p>
      
      <p>If you did not request this, you can safely ignore this email.</p>
      
      <br/>
      <p>Best Regards,<br/>Team</p>
    </div>
  `,                // HTML body
  });
        
    } catch (error) {
        console.log(`Error in email:${error}`);
        
    }

}

