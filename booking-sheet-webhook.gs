/**
 * ============================================================================
 * MUBARAK ARABIAN MANDI HOUSE (@Kachiguda)
 * Zero-Payment Table Booking Webhook for Google Sheets
 * ============================================================================
 * 
 * INSTRUCTIONS FOR RESTAURANT OWNER / MANAGER:
 * 1. Open Google Sheets (https://sheets.google.com) and create a new spreadsheet:
 *    Name it: "Mubarak Mandi - Table Reservations"
 * 
 * 2. In Row 1, set up the following headers in columns A through J:
 *    A1: Timestamp
 *    B1: Booking ID
 *    C1: Guest Name
 *    D1: Phone / WhatsApp
 *    E1: Reservation Date
 *    F1: Time Slot
 *    G1: Party Size
 *    H1: Seating Area
 *    I1: Pre-Ordered Platter
 *    J1: Special Requests / Notes
 * 
 * 3. Go to "Extensions" > "Apps Script" in your Google Sheet menu.
 * 4. Delete any default code in Code.gs, paste this entire file, and click Save (Ctrl+S).
 * 5. Click "Deploy" > "New deployment".
 *    - Click the gear icon next to "Select type" and choose "Web app".
 *    - Description: "Mubarak Table Booking Webhook"
 *    - Execute as: "Me" (your Google account)
 *    - Who has access: "Anyone" (crucial so website can post reservations)
 * 6. Click "Deploy" and authorize access when prompted.
 * 7. Copy the "Web app URL" (it looks like https://script.google.com/macros/s/.../exec).
 * 8. In the website's `js/main.js`, update `GOOGLE_SHEET_WEBHOOK_URL` with your URL.
 * 
 * Done! Every guest booking will now automatically log in real-time to your Google Sheet
 * while simultaneously alerting you on WhatsApp at +91 80968 08181!
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data;
    
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else {
      data = e.parameter;
    }
    
    var now = new Date();
    var timestamp = Utilities.formatDate(now, "Asia/Kolkata", "dd/MM/yyyy HH:mm:ss");
    
    sheet.appendRow([
      timestamp,
      data.bookingId || "MAB-" + Math.floor(1000 + Math.random() * 9000),
      data.guestName || "",
      data.phone || "",
      data.date || "",
      data.timeSlot || "",
      data.partySize || "",
      data.seatingPreference || "Main Hall",
      data.platterPreOrder || "None",
      data.notes || ""
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Reservation successfully recorded for " + (data.guestName || "Guest"),
      bookingId: data.bookingId
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
    
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "online",
    service: "Mubarak Arabian Mandi House Reservation Logger",
    contact: "+91 80968 08181",
    location: "Kachiguda, Hyderabad"
  })).setMimeType(ContentService.MimeType.JSON);
}
