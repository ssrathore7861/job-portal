import nodemailer from 'nodemailer';

// Create a transporter object using the default SMTP transport
const transporter = nodemailer.createTransport({
  service: 'gmail',  // Or use another email service provider
  auth: {
    user: '', // Your email address
    pass: '',  // Your email password or use OAuth2 for better security
  },
});

// Function to send a confirmation email to the applicant
export const sendConfirmationEmail = (toEmail, applicantName, jobTitle) => {
  const mailOptions = {
    from: 'your-email@gmail.com',  // Sender email address
    to: toEmail,                   // Recipient email address
    subject: `Application Confirmation: ${jobTitle}`,  // Email subject
    text: `Hello ${applicantName},\n\nThank you for applying to the job: ${jobTitle}.\n\nWe will review your application and get back to you soon.\n\nBest regards,\nEasily Job Portal Team`,
  };

  // Send the email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("Error sending email: ", error);
    } else {
      console.log("Email sent: " + info.response);
    }
  });
};
