/* Connie's Questions — paste your live values here, in place of the
   placeholder words TALLY_FORM_ID, SHEET_CSV_URL, BUTTONDOWN_USERNAME,
   and AFFILIATE_MEROSS_URL.
   The site works without the account placeholders and will use local
   sample data instead. */
window.CONNIE_CONFIG = {
  // From your Tally form share/embed link (the short id, not the full URL)
  TALLY_FORM_ID: "TALLY_FORM_ID",

  // Published Google Sheet CSV link (answer columns only — no email column)
  SHEET_CSV_URL: "SHEET_CSV_URL",

  // Your Buttondown username, as used in the embed-subscribe URL
  BUTTONDOWN_USERNAME: "BUTTONDOWN_USERNAME",

  // How many questions the site aims to answer each day.
  // The published website does not enforce this by itself; use it in your
  // answering routine. Extra questions wait for the next batch.
  dailyAnswerCap: 10,

  // Ask people to send one question per day, and have the answering
  // routine keep only one question per email address each day.
  onePerEmailPerDay: true,

  // Amazon link for the Meross HomeKit garage door opener (MSG100HK).
  // Amazon Associates link (tag=conniesquesti-20). If this is cleared, product buttons go to the official Meross store.
  AFFILIATE_MEROSS_URL: "https://www.amazon.com/dp/B09W9DHCXJ?tag=conniesquesti-20"
};
