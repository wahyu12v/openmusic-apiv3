const nodemailer = require('nodemailer');

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  }

  async sendEmail(targetEmail, playlist) {
    const message = {
      from: `OpenMusic API <${process.env.SMTP_USER}>`,
      to: targetEmail,
      subject: `Ekspor Playlist: ${playlist.name}`,
      text: 'Berikut adalah data playlist yang Anda minta.',
      attachments: [
        {
          filename: `playlist_${playlist.id}.json`,
          content: JSON.stringify({ playlist }, null, 2),
        },
      ],
    };

    return this._transporter.sendMail(message);
  }
}

module.exports = MailSender;
