// Serverless API endpoint to send DryClean Plus emails securely via Resend
// Can be called by the Website, Admin Panel, and Driver App without requiring any Google Cloud billing.

const RESEND_API_KEY = process.env.RESEND_API_KEY || 're_EvLS5uNq_8W87SwpL22k35f6foWQS4Ct3';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'DryClean Plus <orders@drycleanplus.co.uk>';
const REPLY_TO = 'admindryclean@gmail.com';
const SUPPORT_PHONE = '+44 7424 866802';
const SITE_URL = 'https://drycleanplus.co.uk';

const money = (n) => `£${Number(n || 0).toFixed(2)}`;
const first = (name) => String(name || '').trim().split(/\s+/)[0] || 'there';

function emailWrapper({ title, previewText, content, callToAction }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin: 0; padding: 24px 0 40px; background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1E293B;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06); border: 1px solid #E2E8F0;">
    <div style="background: linear-gradient(135deg, #091E5B 0%, #13368E 60%, #1B4ABF 100%); padding: 32px; text-align: left;">
      <a href="${SITE_URL}" style="font-size: 24px; font-weight: 900; color: #FFFFFF; text-decoration: none;">Dryclean<span style="color: #FFD25E;">Plus+</span></a>
      <div style="display: inline-block; background: rgba(255, 210, 94, 0.2); border: 1px solid rgba(255, 210, 94, 0.4); color: #FFD25E; font-size: 11px; font-weight: 800; letter-spacing: 0.8px; padding: 3px 10px; border-radius: 999px; margin-top: 10px; text-transform: uppercase;">Eco Friendly · Doorstep Care</div>
      <h1 style="font-size: 22px; font-weight: 800; color: #FFFFFF; margin: 12px 0 4px; line-height: 1.25;">${title}</h1>
      <p style="font-size: 14px; color: #CBD5E1; margin: 0;">${previewText}</p>
    </div>
    <div style="padding: 32px;">
      ${content}
      ${callToAction ? callToAction : ''}
    </div>
    <div style="padding: 24px 32px; background: #0F172A; color: #94A3B8; font-size: 12px; text-align: center; border-top: 1px solid #1E293B;">
      <p style="margin: 0 0 10px;">Questions about your order? Reach our London team at <b>${SUPPORT_PHONE}</b> or reply directly to this email.</p>
      <p style="margin: 0;">DryClean Plus Ltd · London, United Kingdom</p>
    </div>
  </div>
</body>
</html>`;
}

function buildConfirmationHtml(order, id) {
  const b = order.bookingData || {};
  const name = first(b.firstName || order.customerName);
  const trackUrl = `${SITE_URL}/track/${encodeURIComponent(id)}`;

  const content = `
    <p style="font-size: 15px; line-height: 1.5; color: #334155;">Hello <b>${name}</b>,</p>
    <p style="font-size: 15px; line-height: 1.5; color: #334155;">Thank you for booking with <b>DrycleanPlus+</b>. We have scheduled our electric collection van for your chosen slot.</p>
    <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 18px 20px; margin: 20px 0;">
      <div style="font-size: 12px; font-weight: 800; text-transform: uppercase; color: #64748B; margin-bottom: 8px;">Collection & Delivery Schedule</div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;"><span style="color:#64748B;">Order Number:</span><span style="font-weight:700;color:#0F172A;">#${id}</span></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;"><span style="color:#64748B;">Collection Slot:</span><span style="font-weight:700;color:#1E5FD8;">${b.collectionDate || 'Pending'} (${b.collectionTime || 'TBD'})</span></div>
      <div style="display:flex;justify-content:space-between;font-size:14px;"><span style="color:#64748B;">Delivery Slot:</span><span style="font-weight:700;color:#0F172A;">${b.deliveryDate || '24-48 Hours'} (${b.deliveryTime || 'TBD'})</span></div>
    </div>
  `;
  const callToAction = `<a href="${trackUrl}" style="display:block;background:linear-gradient(135deg,#1E5FD8 0%,#1346BA 100%);color:#fff;text-align:center;font-size:15px;font-weight:800;text-decoration:none;padding:14px 24px;border-radius:12px;box-shadow:0 4px 14px rgba(30,95,216,0.35);">Follow Order Live</a>`;
  return emailWrapper({ title: `Booking Confirmed #${id}`, previewText: `Collection booked for ${b.collectionDate || 'your slot'}.`, content, callToAction });
}

function buildApprovalHtml(order, id) {
  const b = order.bookingData || {};
  const name = first(b.firstName || order.customerName);
  const trackUrl = `${SITE_URL}/track/${encodeURIComponent(id)}`;

  const rawItems = order.countedItems || order.items || order.lines || b.selectedItems || {};
  let itemsList = [];
  if (Array.isArray(rawItems)) {
    itemsList = rawItems.map(it => ({ name: it.itemType || it.name || 'Garment', qty: Number(it.quantity || it.qty || 1), price: Number(it.unitPrice || it.price || 0) }));
  } else if (typeof rawItems === 'object') {
    itemsList = Object.values(rawItems).map(it => ({ name: it.itemType || it.name || 'Garment', qty: Number(it.quantity || it.qty || 1), price: Number(it.numericPrice || it.price || 0) }));
  }

  const subtotal = Number(order.subtotal || order.pricing?.subtotal || b.totalPrice || 0);
  const discount = Number(order.discountAmount || b.discountAmount || 0);
  const serviceFee = Number(order.serviceFee ?? 2.99);
  const finalTotal = Number(order.transactionAmount || order.totalAmount || (subtotal - discount + serviceFee));

  let itemsHtml = '';
  itemsList.forEach(it => {
    itemsHtml += `<tr><td style="padding:10px;border-bottom:1px solid #F1F5F9;font-weight:600;color:#0F172A;">${it.name}</td><td style="padding:10px;border-bottom:1px solid #F1F5F9;text-align:center;color:#64748B;">×${it.qty}</td><td style="padding:10px;border-bottom:1px solid #F1F5F9;text-align:right;font-weight:700;color:#0F172A;">${money(it.qty * it.price)}</td></tr>`;
  });

  const content = `
    <p style="font-size:15px;line-height:1.5;color:#334155;">Hello <b>${name}</b>,</p>
    <p style="font-size:15px;line-height:1.5;color:#334155;">Your garments for order <b>#${id}</b> have been inspected and counted at our facility.</p>
    <div style="background:#FEF3C7;border:1px solid #FDE68A;border-radius:12px;padding:14px 18px;margin-bottom:20px;">
      <b style="color:#92400E;font-size:14px;display:block;margin-bottom:4px;">⚠️ Action Required:</b>
      <span style="font-size:13px;color:#B45309;line-height:1.4;">Please review and approve the updated total below so we can start cleaning.</span>
    </div>
    <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:18px 20px;margin-bottom:24px;">
      <table style="width:100%;border-collapse:collapse;">
        <thead><tr><th style="text-align:left;font-size:11px;color:#64748B;padding:8px 10px;border-bottom:2px solid #E2E8F0;">Item</th><th style="text-align:center;font-size:11px;color:#64748B;padding:8px 10px;border-bottom:2px solid #E2E8F0;">Qty</th><th style="text-align:right;font-size:11px;color:#64748B;padding:8px 10px;border-bottom:2px solid #E2E8F0;">Amount</th></tr></thead>
        <tbody>${itemsHtml || '<tr><td colspan="3" style="text-align:center;padding:10px;color:#64748B;">Count completed</td></tr>'}</tbody>
      </table>
      <div style="margin-top:16px;border-top:1px dashed #CBD5E1;padding-top:12px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;"><span style="color:#64748B;">Garments Subtotal:</span><span style="font-weight:700;color:#0F172A;">${money(subtotal)}</span></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;"><span style="color:#64748B;">Service Fee:</span><span style="font-weight:700;color:#0F172A;">${money(serviceFee)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:900;color:#091E5B;padding-top:14px;margin-top:14px;border-top:2px solid #CBD5E1;">
          <span>New Total Payable:</span><span>${money(finalTotal)}</span>
        </div>
      </div>
    </div>
  `;
  const callToAction = `<a href="${trackUrl}" style="display:block;background:linear-gradient(135deg,#FFB800 0%,#E69D00 100%);color:#07194A;text-align:center;font-size:15px;font-weight:800;text-decoration:none;padding:14px 24px;border-radius:12px;box-shadow:0 4px 14px rgba(255,184,0,0.35);">Review & Approve Order Now</a>`;
  return emailWrapper({ title: `Please Approve Order #${id}`, previewText: `New total: ${money(finalTotal)}. Review to start cleaning.`, content, callToAction });
}

function buildDeliveredHtml(order, id) {
  const b = order.bookingData || {};
  const name = first(b.firstName || order.customerName);
  const trackUrl = `${SITE_URL}/track/${encodeURIComponent(id)}`;
  const finalTotal = Number(order.transactionAmount || order.totalAmount || b.totalPrice || 0);

  const content = `
    <p style="font-size:15px;line-height:1.5;color:#334155;">Hello <b>${name}</b>,</p>
    <p style="font-size:15px;line-height:1.5;color:#334155;">Your clean garments for order <b>#${id}</b> have been delivered to your doorstep. We hope you love the results!</p>
    <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-left:4px solid #059669;border-radius:14px;padding:18px 20px;margin:24px 0;">
      <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#64748B;margin-bottom:10px;">Official Tax Receipt / Invoice</div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;"><span style="color:#64748B;">Invoice Number:</span><span style="font-weight:700;color:#0F172A;">INV-${id}</span></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;"><span style="color:#64748B;">Payment Status:</span><span style="font-weight:800;color:#059669;">Paid & Completed</span></div>
      <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:900;color:#091E5B;padding-top:14px;margin-top:14px;border-top:2px solid #CBD5E1;">
        <span>Total Paid:</span><span style="color:#059669;">${money(finalTotal)}</span>
      </div>
    </div>
  `;
  const callToAction = `<a href="${SITE_URL}/new-order" style="display:block;background:linear-gradient(135deg,#1E5FD8 0%,#1346BA 100%);color:#fff;text-align:center;font-size:15px;font-weight:800;text-decoration:none;padding:14px 24px;border-radius:12px;box-shadow:0 4px 14px rgba(30,95,216,0.35);">Book Next Clean</a>`;
  return emailWrapper({ title: `Order Delivered · Receipt #${id}`, previewText: `Your order #${id} has been delivered. View receipt.`, content, callToAction });
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { type, order, recipientEmail } = req.body || {};
    const targetEmail = recipientEmail || order?.bookingData?.email || order?.email;

    if (!targetEmail || !targetEmail.includes('@')) {
      return res.status(400).json({ error: 'Valid recipientEmail is required' });
    }

    const id = order?.orderId || order?.id || 'order';
    let subject = '';
    let html = '';

    if (type === 'order_confirmed') {
      subject = `Booking Confirmed: Order #${id} · DryClean Plus`;
      html = buildConfirmationHtml(order, id);
    } else if (type === 'awaiting_approval') {
      subject = `Action Required: Please approve order #${id} · DryClean Plus`;
      html = buildApprovalHtml(order, id);
    } else if (type === 'delivered') {
      subject = `Invoice & Receipt: Order #${id} · DryClean Plus`;
      html = buildDeliveredHtml(order, id);
    } else {
      return res.status(400).json({ error: `Unknown email type "${type}"` });
    }

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [targetEmail.trim()],
        reply_to: REPLY_TO,
        subject,
        html
      })
    });

    const data = await resendRes.json();
    return res.status(resendRes.ok ? 200 : resendRes.status).json(data);
  } catch (error) {
    console.error('[send-email] Error:', error);
    return res.status(500).json({ error: error.message });
  }
}
