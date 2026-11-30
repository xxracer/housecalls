/**
 * Noble Health House Calls — contact form endpoint (Google Apps Script).
 *
 * Receives the JSON posted by the Next.js server action, sends an email to
 * the clinic, sends a confirmation to the patient, and optionally logs the
 * lead to a Google Sheet.
 *
 * Setup is documented in ./README.md. Never hard-code the secret here.
 */

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty('CONTACT_SECRET');
    if (expectedSecret && body.secret !== expectedSecret) {
      return respond({ ok: false, error: 'unauthorized' });
    }

    var required = ['name', 'email', 'phone', 'service'];
    for (var i = 0; i < required.length; i++) {
      if (!body[required[i]]) {
        return respond({ ok: false, error: 'missing_' + required[i] });
      }
    }

    var notifyEmails = (
      props.getProperty('NOTIFY_EMAILS') ||
      'info@noblehousecalls.com,alex.guerra@actiniumholdings.com,noblehealthinc@gmail.com'
    )
      .split(',')
      .map(function (email) { return email.trim(); })
      .filter(function (email) { return email.length > 0; })
      .join(',');
    var serviceLabel = body.serviceLabel || body.service;
    var visitLabels = {
      telehealth: 'Telehealth video visit',
      clinic: 'In person at the Katy clinic',
      home: 'Home visit (homebound)',
    };
    var visitLabel = visitLabels[body.visitType] || body.visitType || 'Not specified';

    var clinicHtml = [
      '<h2>New appointment request</h2>',
      '<p><strong>Name:</strong> ' + esc(body.name) + '</p>',
      '<p><strong>Phone:</strong> ' + esc(body.phone) + '</p>',
      '<p><strong>Email:</strong> ' + esc(body.email) + '</p>',
      '<p><strong>Service:</strong> ' + esc(serviceLabel) + '</p>',
      '<p><strong>Visit type:</strong> ' + esc(visitLabel) + '</p>',
      '<p><strong>Message:</strong><br>' + esc(body.message || '(none)').replace(/\n/g, '<br>') + '</p>',
      '<hr>',
      '<p><small>Request ID: ' + esc(body.requestId || '') + '<br>',
      'Submitted: ' + esc(body.submittedAt || '') + '<br>',
      'Source: ' + esc(body.source || '') + '</small></p>',
    ].join('');

    MailApp.sendEmail({
      to: notifyEmails,
      subject: 'New appointment request — ' + serviceLabel,
      htmlBody: clinicHtml,
      replyTo: body.email,
    });

    var patientHtml = [
      '<p>Hi ' + esc(body.name) + ',</p>',
      '<p>We received your request for <strong>' + esc(serviceLabel) + '</strong> (' + esc(visitLabel) + ').</p>',
      '<p>A member of our team will contact you to confirm eligibility, verify insurance, and schedule your visit.</p>',
      '<p>If this is an emergency, call 911.</p>',
      '<p>— Noble Health House Calls<br>(832) 263-1582</p>',
    ].join('');

    MailApp.sendEmail({
      to: body.email,
      subject: 'We received your request — Noble Health House Calls',
      htmlBody: patientHtml,
    });

    var sheetId = props.getProperty('SHEET_ID');
    if (sheetId) {
      var sheet = SpreadsheetApp.openById(sheetId).getSheets()[0];
      sheet.appendRow([
        new Date(),
        body.name,
        body.phone,
        body.email,
        serviceLabel,
        visitLabel,
        body.message || '',
        body.requestId || '',
      ]);
    }

    return respond({ ok: true });
  } catch (err) {
    return respond({ ok: false, error: String(err) });
  }
}

function respond(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
