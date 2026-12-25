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
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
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

  async function sendRegistrationSubmittedEmail({ registration }) {
    if (!registration?.email) {
      return { sent: false, reason: 'No student email provided' }
    }
    if (!configured || !transporter) {
      return {
        sent: false,
        reason: 'SMTP not configured (set SMTP_PASS in Backend/.env to enable email delivery)',
      }
    }

    const subject = `Registration Received (Status: Pending) — ${registration.registrationNo}`
    const text = [
      `Hello ${registration.fullName},`,
      '',
      'Thank you for submitting your registration at Smart Computer Academy & Studio.',
      `Registration Number: ${registration.registrationNo}`,
      `Course: ${registration.course}`,
      `Application Status: ${registration.status || 'Pending'}`,
      `Payment Status: ${registration.paymentStatus || 'Pending'} (₹${registration.paymentAmount || 0})`,
      '',
      'Your application is currently under review. Once approved by the academy, you will receive another email.',
      'You can track your status, Payment Receipt, Era ID, Admit Card, and Certificate anytime on our website under Registration -> Check Status.',
      '',
      'Regards,',
      'Smart Computer Academy & Studio',
      'Near SBI ATM, Station Bazar, Sabira, Odisha · 7978322472 / 9937670299',
    ].join('\n')

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0f214d; color: #ffffff; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Smart Computer Academy &amp; Studio</h2>
          <p style="margin: 4px 0 0; font-size: 13px; color: #fbbf24;">Registration Submitted — Status: Pending</p>
        </div>
        <div style="padding: 24px; color: #0f172a;">
          <p>Hello <strong>${registration.fullName}</strong>,</p>
          <p>We have received your online admission registration. Your application is currently <strong>Pending</strong> verification by the academy.</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin: 16px 0;">
            <p style="margin: 4px 0;"><strong>Registration No:</strong> <span style="color: #1d4ed8; font-weight: bold;">${registration.registrationNo}</span></p>
            <p style="margin: 4px 0;"><strong>Course:</strong> ${registration.course}</p>
            <p style="margin: 4px 0;"><strong>Application Status:</strong> <span style="color: #b45309; font-weight: bold;">${registration.status || 'Pending'}</span></p>
            <p style="margin: 4px 0;"><strong>Payment Status:</strong> ${registration.paymentStatus || 'Pending'} (₹${registration.paymentAmount || 0})</p>
          </div>
          <p style="font-size: 13px; color: #475569;">
            Save your Registration Number. You can check your status, print your Payment Receipt, and view your Era ID, Admit Card, and Certificate under <strong>Registration → Check Status</strong>.
          </p>
        </div>
        <div style="background: #f1f5f9; padding: 12px 24px; font-size: 12px; color: #64748b;">
          Near SBI ATM, Station Bazar, Sabira, Odisha · 7978322472 / 9937670299
        </div>
      </div>
    `

    await transporter.sendMail({
      from: smtpConfig.from || smtpConfig.user,
      to: registration.email,
      subject,
      text,
      html,
    })

    return { sent: true, to: registration.email }
  }

  async function sendRegistrationStatusEmail({ registration, student = null, studentPassword = '' }) {
    if (!registration?.email) {
      return { sent: false, reason: 'No student email provided' }
    }
    if (!configured || !transporter) {
      return {
        sent: false,
        reason: 'SMTP not configured (set SMTP_PASS in Backend/.env to enable email delivery)',
      }
    }

    const subject = `Registration Update (${registration.status}) — ${registration.registrationNo}`
    const text = [
      `Hello ${registration.fullName},`,
      '',
      'Your registration at Smart Computer Academy & Studio has been updated:',
      `Registration Number: ${registration.registrationNo}`,
      `Course: ${registration.course}`,
      `Application Status: ${registration.status}`,
      `Payment Status: ${registration.paymentStatus} (₹${registration.paymentAmount || 0})`,
      student?.studentId ? `Student Portal ID: ${student.studentId}` : null,
      studentPassword ? `Student Portal Password: ${studentPassword}` : null,
      registration.eraUserId ? `Era User ID: ${registration.eraUserId}` : null,
      registration.eraPassword ? `Era Password: ${registration.eraPassword}` : null,
      registration.admitCardReady ? `Admit Card: Ready (Roll No: ${registration.rollNumber || 'Assigned'})` : null,
      registration.certificateReady ? `Certificate: Ready (${registration.certificateNo || 'Issued'})` : null,
      registration.remarks ? `Remarks: ${registration.remarks}` : null,
      '',
      student?.studentId && studentPassword
        ? `You can log in to the Student Portal using Student ID "${student.studentId}" and Password "${studentPassword}".`
        : null,
      'Please visit Registration -> Check Status on our website to view and print your updated details.',
      '',
      'Regards,',
      'Smart Computer Academy & Studio',
    ]
      .filter(Boolean)
      .join('\n')

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0f214d; color: #ffffff; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Smart Computer Academy &amp; Studio</h2>
          <p style="margin: 4px 0 0; font-size: 13px; color: #fbbf24;">Registration Status Update: ${registration.status}</p>
        </div>
        <div style="padding: 24px; color: #0f172a;">
          <p>Hello <strong>${registration.fullName}</strong>,</p>
          <p>Your admission status has been updated. Please check the summary below:</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin: 16px 0;">
            <p style="margin: 4px 0;"><strong>Registration No:</strong> <span style="color: #1d4ed8; font-weight: bold;">${registration.registrationNo}</span></p>
            <p style="margin: 4px 0;"><strong>Course:</strong> ${registration.course}</p>
            <p style="margin: 4px 0;"><strong>Application Status:</strong> <strong style="color: #166534;">${registration.status}</strong></p>
            <p style="margin: 4px 0;"><strong>Payment Status:</strong> ${registration.paymentStatus} (₹${registration.paymentAmount || 0})</p>
            ${student?.studentId ? `<p style="margin: 8px 0 4px;"><strong>Student Portal ID:</strong> <span style="color: #1d4ed8; font-weight: bold;">${student.studentId}</span></p>` : ''}
            ${studentPassword ? `<p style="margin: 4px 0;"><strong>Student Portal Password:</strong> <span style="color: #0f214d; font-weight: bold;">${studentPassword}</span></p>` : ''}
            ${registration.eraUserId ? `<p style="margin: 4px 0;"><strong>Era User ID:</strong> ${registration.eraUserId} ${registration.eraPassword ? `(Password: ${registration.eraPassword})` : ''}</p>` : ''}
            ${registration.admitCardReady ? `<p style="margin: 4px 0;"><strong>Admit Card:</strong> Ready to Print (Roll No: ${registration.rollNumber || 'Assigned'})</p>` : ''}
            ${registration.certificateReady ? `<p style="margin: 4px 0;"><strong>Certificate:</strong> Ready (${registration.certificateNo || 'Issued'})</p>` : ''}
            ${registration.remarks ? `<p style="margin: 6px 0 0;"><strong>Remarks:</strong> ${registration.remarks}</p>` : ''}
          </div>
          ${student?.studentId && studentPassword ? `<p style="font-size: 13px; color: #0f214d; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 10px 12px;"><strong>Student Portal Login:</strong> Use your Student ID (<strong>${student.studentId}</strong>) and Password (<strong>${studentPassword}</strong>) to sign in to the Student Portal.</p>` : ''}
          <p style="font-size: 13px; color: #475569;">
            Visit <strong>Registration → Check Status</strong> on our website using your Registration Number and Mobile/DOB to print your Receipt, Admit Card, or view your Certificate.
          </p>
        </div>
        <div style="background: #f1f5f9; padding: 12px 24px; font-size: 12px; color: #64748b;">
          Near SBI ATM, Station Bazar, Sabira, Odisha · 7978322472 / 9937670299
        </div>
      </div>
    `

    await transporter.sendMail({
      from: smtpConfig.from || smtpConfig.user,
      to: registration.email,
      subject,
      text,
      html,
    })

    return { sent: true, to: registration.email }
  }

  return {
    isConfigured: () => configured,
    verifyConnection,
    sendStudentWelcomeEmail,
    sendEnquiryEmail,
    sendRegistrationSubmittedEmail,
    sendRegistrationStatusEmail,
  }
}

module.exports = { createMailerService }
