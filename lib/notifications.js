/**
 * Real-Time Lead Notification System for National Packers & Movers
 * Sends instant mobile push alerts to Telegram & Email whenever a new quote inquiry or AI chat lead arrives.
 */
import { escapeHtml } from './security.js';

export async function sendTelegramNotification(lead) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn('[NOTIFICATIONS] Telegram credentials missing in .env.local');
    return false;
  }

  const cleanPhone = (lead.phone || '').replace(/[^0-9+]/g, '');
  const timeString = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

  const safeName = escapeHtml(lead.name || 'Web Visitor');
  const safePhoneDisplay = escapeHtml(lead.phone || 'Not provided');
  const safeFrom = escapeHtml(lead.from || 'Origin');
  const safeTo = escapeHtml(lead.to || 'Destination');
  const safeMoveType = escapeHtml(lead.moveType || 'Household');
  const safeDate = escapeHtml(lead.date || 'Flexible');
  const safeNotes = escapeHtml(lead.notes || 'None');
  const safeSource = escapeHtml(lead.source || 'Website Quote Form');

  const messageText = `
🚨 <b>NEW SHIFTING LEAD RECEIVED!</b>
━━━━━━━━━━━━━━━━━━
👤 <b>Customer:</b> ${safeName}
📞 <b>Phone:</b> <a href="tel:${escapeHtml(cleanPhone)}">${safePhoneDisplay}</a>
🚚 <b>Route:</b> ${safeFrom} ➔ ${safeTo}
📦 <b>Type:</b> ${safeMoveType}
📅 <b>Shifting Date:</b> ${safeDate}
📝 <b>Details:</b> ${safeNotes}
📍 <b>Source:</b> ${safeSource}
⏰ <b>Time:</b> ${escapeHtml(timeString)}
━━━━━━━━━━━━━━━━━━
👉 <i>Tap phone number above to call customer instantly!</i>
`.trim();

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });

    if (res.ok) {
      console.log('[NOTIFICATIONS] Telegram alert sent successfully for lead:', lead.phone);
      return true;
    } else {
      const errJson = await res.json();
      console.error('[NOTIFICATIONS] Telegram API error:', errJson);
      return false;
    }
  } catch (err) {
    console.error('[NOTIFICATIONS] Failed to send Telegram alert:', err);
    return false;
  }
}

export async function sendEmailNotification(lead) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[NOTIFICATIONS] RESEND_API_KEY missing in .env.local');
    return false;
  }

  const cleanPhone = (lead.phone || '').replace(/[^0-9+]/g, '');
  const timeString = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

  const safeName = escapeHtml(lead.name || 'Web Visitor');
  const safePhoneHref = escapeHtml(cleanPhone);
  const safePhoneDisplay = escapeHtml(lead.phone || 'N/A');
  const safeFrom = escapeHtml(lead.from || 'Origin');
  const safeTo = escapeHtml(lead.to || 'Destination');
  const safeMoveType = escapeHtml(lead.moveType || 'Household Shifting');
  const safeDate = escapeHtml(lead.date || 'Flexible');
  const safeNotes = escapeHtml(lead.notes || 'None');
  const safeSource = escapeHtml(lead.source || 'Website Quote Form');

  const htmlContent = `
  <div style="font-family: Arial, sans-serif; background-color: #0b132b; padding: 20px; color: #ffffff; border-radius: 8px;">
    <div style="background-color: #1c2541; padding: 20px; border-radius: 8px; border-left: 5px solid #F7B731;">
      <h2 style="color: #F7B731; margin-top: 0;">🚨 New Lead Alert — National Packers &amp; Movers</h2>
      <p style="font-size: 15px; color: #e2e8f0;">A new shifting quote inquiry has just been submitted on your website.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #ffffff;">
        <tr><td style="padding: 8px 0; color: #94a3b8; width: 140px;">Customer Name:</td><td style="font-weight: bold; color: #ffffff;">${safeName}</td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Phone Number:</td><td style="font-weight: bold; color: #F7B731;"><a href="tel:${safePhoneHref}" style="color: #F7B731; text-decoration: underline;">${safePhoneDisplay}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Shifting Route:</td><td style="font-weight: bold;">${safeFrom} ➔ ${safeTo}</td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Cargo / Service:</td><td>${safeMoveType}</td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Shifting Date:</td><td>${safeDate}</td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Notes / Details:</td><td>${safeNotes}</td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Source Channel:</td><td>${safeSource}</td></tr>
        <tr><td style="padding: 8px 0; color: #94a3b8;">Submission Time:</td><td>${escapeHtml(timeString)}</td></tr>
      </table>

      <div style="margin-top: 25px; text-align: center;">
        <a href="tel:${safePhoneHref}" style="background-color: #F7B731; color: #0b132b; padding: 12px 24px; font-weight: bold; text-decoration: none; border-radius: 6px; display: inline-block;">📞 Tap to Call Customer Now</a>
      </div>
    </div>
    <p style="font-size: 12px; color: #64748b; text-align: center; margin-top: 15px;">National Packers &amp; Movers HQ — Real-time Lead Dispatch System</p>
  </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: `National Packers & Movers <${process.env.SENDER_EMAIL || 'onboarding@resend.dev'}>`,
        to: [process.env.RECIPIENT_EMAIL || 'cjhampaty@gmail.com'],
        subject: `🚨 NEW LEAD: ${lead.name || 'Web Customer'} (${lead.from || 'Origin'} ➔ ${lead.to || 'Destination'})`,
        html: htmlContent
      })
    });

    if (res.ok) {
      console.log('[NOTIFICATIONS] Resend email alert sent successfully to npmdhanbad11@gmail.com');
      return true;
    } else {
      const errText = await res.text();
      console.error('[NOTIFICATIONS] Resend API error:', errText);
      return false;
    }
  } catch (err) {
    console.error('[NOTIFICATIONS] Failed to send Resend email:', err);
    return false;
  }
}

export async function sendLeadNotifications(leadData) {
  try {
    // Run notification dispatches non-blockingly
    await Promise.allSettled([
      sendTelegramNotification(leadData),
      sendEmailNotification(leadData)
    ]);
  } catch (err) {
    console.error('[NOTIFICATIONS] Error dispatching notifications:', err);
  }
}
