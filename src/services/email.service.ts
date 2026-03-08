import nodemailer from 'nodemailer';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

const transporter = nodemailer.createTransport({
    // Configure your email provider here
    // For demo purposes, we might log to console implies Ethereal or similar
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'ethereal.user@email.com',
        pass: 'ethereal_pass',
    },
});

export const sendApprovalRequestEmail = async (visitRequest: any, approver: any) => {
    const mailOptions = {
        from: '"System" <system@snjb.org>',
        to: approver.email,
        subject: `Action Required: Visit Approval Request - ${visitRequest.sessionTopic}`,
        html: `
            <h3>Visit Approval Request</h3>
            <p><strong>Staff:</strong> ${visitRequest.staff.name} (${visitRequest.staff.organization})</p>
            <p><strong>Topic:</strong> ${visitRequest.sessionTopic}</p>
            <p><strong>Date:</strong> ${new Date(visitRequest.visitStartDate).toLocaleDateString()} to ${new Date(visitRequest.visitEndDate).toLocaleDateString()}</p>
            <p>Please review and approve the request using the link below:</p>
            <p><a href="http://localhost:5173/quick-approval/${visitRequest.id}/${approver.role.toLowerCase()}" style="padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">Review Request</a></p>
        `,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`Approval email sent to ${approver.role}: ${approver.email} - ID: ${info.messageId}`);
    } catch (error) {
        console.error(`Error sending ${approver.role} approval email:`, error);
    }
};

export const sendPermissionLetter = async (visitRequest: any) => {
    const doc = new PDFDocument();
    const filePath = path.join(__dirname, `../../temp/permission_${visitRequest.id}.pdf`);

    // Ensure temp dir exists
    if (!fs.existsSync(path.join(__dirname, '../../temp'))) {
        fs.mkdirSync(path.join(__dirname, '../../temp'));
    }

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // PDF Content
    doc.fontSize(20).text('Permission Letter', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
    doc.moveDown();
    doc.text(`To,`);
    doc.text(`${visitRequest.staff.name}`);
    doc.text(`${visitRequest.staff.organization}`);
    doc.moveDown();
    doc.text(`Subject: Permission for Visiting Staff`);
    doc.moveDown();
    doc.text(`Dear Sir/Madam,`);
    doc.moveDown();
    doc.text(`This is to inform you that your visit request for session "${visitRequest.sessionTopic}" from ${new Date(visitRequest.visitStartDate).toLocaleDateString()} to ${new Date(visitRequest.visitEndDate).toLocaleDateString()} has been approved.`);
    doc.moveDown();
    doc.text(`Regards,`);
    doc.text(`Director, SNJB`);

    doc.end();

    await new Promise((resolve) => stream.on('finish', resolve));

    // Send Email
    const mailOptions = {
        from: '"System" <system@snjb.org>',
        to: visitRequest.staff.email || 'admin@demo.com', // Fallback to admin if staff email missing
        subject: 'Visit Permission Letter',
        text: 'Please find attached the permission letter for your visit.',
        attachments: [
            {
                filename: 'Permission_Letter.pdf',
                path: filePath,
            },
        ],
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Message sent: %s', info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};
