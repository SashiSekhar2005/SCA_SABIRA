const nodemailer = require('nodemailer')

function isSmtpConfigured(smtp) {
  return Boolean(
    smtp?.host &&
      smtp?.user &&
      smtp?.pass &&
      smtp.pass !== 'your_gmail_app_password'
  )
}

function createMailerService(smtpConfig) {
  const cleanUser = typeof smtpConfig?.user === 'string' ? smtpConfig.user.trim() : ''
  const cleanPass = typeof smtpConfig?.pass === 'string' ? smtpConfig.pass.replace(/\s+/g, '') : ''
  const configured = isSmtpConfigured({ ...smtpConfig, user: cleanUser, pass: cleanPass })

  const transporter = configured
    ? nodemailer.createTransport({
        host: smtpConfig.host,
        port: Number(smtpConfig.port) || 587,
        secure: Number(smtpConfig.port) === 465,
        connectionTimeout: 4000,
        greetingTimeout: 4000,
        socketTimeout: 5000,
        auth: {
          user: cleanUser,
          pass: cleanPass,
        },
      })
    : null

  async function verifyConnection() {
    if (!configured || !transporter) {
      return { ok: false, reason: 'SMTP_PASS placeholder is still set in Backend/.env' }
    }
    try {
      await transporter.verify()
      return { ok: true }
    } catch (err) {
      const hint =
        err.message.includes('535') && smtpConfig.host === 'smtp.gmail.com'
          ? ' (Gmail requires a 16-character App Password, not your regular Gmail password)'
          : ''
      return { ok: false, reason: `${err.message}${hint}` }
    }
  }

  async function sendStudentWelcomeEmail({ student }) {
    if (!student?.email) {
      return { sent: false, reason: 'No student email provided' }
    }

    if (!configured || !transporter) {
      return {
        sent: false,
        reason: 'SMTP not configured (set SMTP_PASS in Backend/.env to enable email delivery)',
      }
    }

    const subject = `Welcome to Smart Computer Academy — Your Student ID: ${student.studentId}`
    const text = [
      `Hello ${student.name},`,
      '',
      'Your student account has been created at Smart Computer Academy & Studio.',
      `Student ID: ${student.studentId}`,
      `Course: ${student.course}`,
      `Batch: ${student.batch}`,
      '',
      'You can log in to the Student Portal using your Student ID and the password provided by the academy.',
      '',
      'Regards,',
      'Smart Computer Academy & Studio',
      'Near SBI ATM, Station Bazar, Smart, Odisha',
    ].join('\n')

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0f214d; color: #ffffff; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Smart Computer Academy &amp; Studio</h2>
          <p style="margin: 4px 0 0; font-size: 13px; color: #fbbf24;">Student Registration Confirmation</p>
        </div>
        <div style="padding: 24px; color: #0f172a;">
          <p>Hello <strong>${student.name}</strong>,</p>
          <p>Your Student Portal account is now active. Here are your registration details:</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin: 16px 0;">
            <p style="margin: 4px 0;"><strong>Student ID:</strong> <span style="color: #1d4ed8; font-weight: bold;">${student.studentId}</span></p>
            <p style="margin: 4px 0;"><strong>Course:</strong> ${student.course}</p>
            <p style="margin: 4px 0;"><strong>Batch:</strong> ${student.batch}</p>
          </div>
          <p style="font-size: 13px; color: #475569;">
            Use your Student ID and password on the Student Portal to access course PDFs and lecture videos.
          </p>
        </div>
        <div style="background: #f1f5f9; padding: 12px 24px; font-size: 12px; color: #64748b;">
          Near SBI ATM, Station Bazar, Smart, Odisha · 7978322472 / 9937670299
        </div>
      </div>
    `

    await transporter.sendMail({
      from: smtpConfig.from || smtpConfig.user,
      to: student.email,
      subject,
      text,
      html,
    })

    return { sent: true, to: student.email }
  }

  async function sendEnquiryEmail({ name, phone, email, interest, message, officialEmail }) {
    const recipient = officialEmail || smtpConfig.user
    if (!configured || !transporter || !recipient) {
      return {
        sent: false,
        reason: 'SMTP not configured (set SMTP_PASS in Backend/.env to deliver enquiry emails)',
      }
    }

    const subject = `New Website Enquiry: ${interest || 'General Enquiry'} — ${name}`
    const text = [
      'New enquiry received from Smart Computer Academy & Studio website:',
      '',
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      email ? `Email: ${email}` : null,
      `Interested In: ${interest || 'General Enquiry'}`,
      `Message: ${message || '(none)'}`,
    ]
      .filter(Boolean)
      .join('\n')

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0f214d; color: #ffffff; padding: 18px 24px;">
          <h2 style="margin: 0; font-size: 18px;">New Website Enquiry</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #fbbf24;">Smart Computer Academy &amp; Studio</p>
        </div>
        <div style="padding: 22px 24px; color: #0f172a;">
          <p style="margin: 6px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 6px 0;"><strong>Phone / WhatsApp:</strong> ${phone}</p>
          ${email ? `<p style="margin: 6px 0;"><strong>Email:</strong> ${email}</p>` : ''}
          <p style="margin: 6px 0;"><strong>Interested In:</strong> ${interest || 'General Enquiry'}</p>
          <p style="margin: 10px 0 0;"><strong>Message:</strong><br/>${message || '—'}</p>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: smtpConfig.from || smtpConfig.user,
      to: recipient,
      replyTo: email || undefined,
      subject,
      text,
      html,
    })

    return { sent: true, to: recipient }
  }

  return {
    isConfigured: () => configured,
    verifyConnection,
    sendStudentWelcomeEmail,
    sendEnquiryEmail,
  }
}

module.exports = { createMailerService }
