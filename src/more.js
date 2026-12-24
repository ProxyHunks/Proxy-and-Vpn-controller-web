// Extra sections per page: [heading, text, example]
export const MORE = {
  residential: [
    ['Planning a test', 'Write down the country, the pages, what you expect to see and how you will record it before you connect. It keeps data use low and makes results comparable.', 'Plan: Kenya and UK, home page and checkout. Record currency, delivery fee, payment options, exit IP and date.'],
    ['Estimating data', 'Multiply average page weight by the number of page loads, then leave a margin for retries.', 'At 3 MB a page, 200 loads is about 600 MB.'],
    ['Common mistakes', 'Changing address halfway through a sign-in, comparing results taken on different days, and leaving cookies from an earlier country. Use a fresh private window for each location.']],
  static: [
    ['Setting up an allow list', 'Connect through the static proxy, confirm the exit IP, then add exactly that address to the service. Keep a second approved route so you are not locked out.', 'An admin adds the address as “Office proxy”, with the renewal date in the note.'],
    ['Renewals', 'Track when the rental ends. If the address changes, update every allow list that names it.']],
  mobile: [
    ['What to test', 'Page weight on a phone, mobile-only redirects, carrier messaging, sign-up flows and how long requests take.', 'Load the sign-up page five times and note the slowest load, not only the fastest.'],
    ['Reading results', 'A mobile exit address does not reproduce signal strength. Your phone’s own connection still affects speed, so test on both Wi-Fi and data.']],
  usecases: [
    ['Localisation review', 'Check language, dates, currency, phone formats and legal notices for each market, and save a screenshot of each.', 'A Tanzanian visitor should see shilling prices labelled TZS, not KES.'],
    ['Support reproduction', 'When a customer reports a regional problem, connect from the same country and follow their steps.', 'A user in Rwanda cannot see a payment option. Support reproduces it and attaches the exit country to the bug report.']],
  developers: [
    ['A release checklist', 'For each target country, check the landing page, sign-up, payment, emails and error messages. Record pass or fail with the exit IP.'],
    ['Do not trust location alone', 'IP location databases are sometimes wrong. Let users change country and currency by hand.', 'A traveller in Uganda with a Kenyan card should still be able to choose Kenya.']],
  teams: [
    ['Onboarding a new member', 'Send the app, a named profile and their own login. Have them connect and report the exit IP before starting work.'],
    ['Keeping it safe', 'Share credentials through a password manager, not a group chat. Change them when someone leaves.']],
  features: [
    ['Quick setup', 'Paste one line and the app fills in host, port, login and password.', 'user:pass@proxy.example.com:1080'],
    ['Favourites and recent', 'Mark the servers you use daily, and find the last ones you connected to under Recent.']],
  how: [
    ['SOCKS5 and HTTP paths', 'SOCKS5 forwards connections of many kinds. HTTP profiles carry TCP traffic, so features that need UDP may not work.'],
    ['When the proxy stops', 'Pages stop loading if the server is unreachable. Check the profile with Test proxy, or switch to another.']],
  download: [
    ['If the install fails', 'Check that the phone runs Android 10 or newer, has free space and downloaded the whole file. Remove an older copy signed differently, then try again.'],
    ['Staying up to date', 'Download new versions only from this website, and be wary of copies sent by chat.']],
  security: [
    ['Protect your login', 'Treat proxy passwords like any other password. Do not post screenshots that show them.'],
    ['Banking and mobile money', 'Disconnect before using banking or M-Pesa services. A changing location can trigger security checks, and an untrusted proxy adds risk.']],
  resources: [
    ['Reading a proxy line', 'In socks5://anna:secret@203.0.113.7:1080, the parts are protocol, username, password, address and port.'],
    ['Before asking for help', 'Send the app version, phone model, Android version, protocol and the exact error. Never send your password.']],
  faq: [
    ['Why is it slower?', 'Traffic takes a longer route. Try a server closer to you or to the website.'],
    ['Why does a site ask me to verify?', 'It saw a new location or a shared address. Follow its normal checks.'],
    ['Does it use extra data?', 'The app forwards your normal traffic, with a little added by the proxy connection.']],
  glossary: [
    ['SOCKS5', 'A protocol that relays connections through a server.'], ['CONNECT', 'The HTTP method that opens a tunnel for HTTPS.'], ['CGNAT', 'A way for a carrier to share one public address among many customers.'], ['DNS', 'The system that turns names into IP addresses.']],
  blog: [
    ['How to judge a proxy provider', 'Look for clear sourcing of addresses, a published acceptable use policy, a way to replace a dead proxy and honest limits on data. Start with the smallest plan and test from your own phone.', 'Over one week, note connection failures, speed at busy hours and whether the country matched.'],
    ['Why your IP location looks wrong', 'Location is looked up in databases that are updated at different times, so two sites may disagree about the same address.']],
  legal: [
    ['Reporting abuse', 'Email support@proxyhunks.xyz with the address, time and time zone, and what happened.'],
    ['Data you should protect', 'If you collect personal data while testing, data protection law may apply, including Kenya’s Data Protection Act, 2019.']],
};
