// Deploy as a Google Apps Script web app.
const SPREADSHEET_ID = '1q0TR7r4QM02s25xbakVxTfVKmC-4OFxmNPerTzK6fe0';
const NOTIFICATION_EMAIL = 'spaciqinteriors@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const fields = ['name', 'email', 'phone', 'service', 'budget', 'message'];
    if (!data || !fields.every(key => typeof data[key] === 'string') ||
        !data.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
        !/^\+?[\d\s().-]+$/.test(data.phone) ||
        data.phone.replace(/\D/g, '').length < 7 || data.phone.replace(/\D/g, '').length > 15) {
      return output(false);
    }
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName('Enquiries') || spreadsheet.insertSheet('Enquiries');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Date', 'Name', 'Email', 'Phone', 'Service', 'Budget', 'Message']);
    }
    const values = fields.map(key => data[key]);
    sheet.appendRow([new Date(), ...values]);
    MailApp.sendEmail({
      to: NOTIFICATION_EMAIL,
      subject: 'New Spaciq Interiors enquiry',
      body: fields.map(key => key + ': ' + data[key]).join('\n')
    });
    return output(true);
  } catch (error) {
    return output(false);
  }
}

function output(success) {
  return ContentService.createTextOutput(JSON.stringify({ success }))
    .setMimeType(ContentService.MimeType.JSON);
}
