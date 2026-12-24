import { MORE } from './more.js';
const s = (h, t, e, c) => ({ h, t, e, c });
const byo = s('Use it with the app', 'Already have this type from a provider? Add its host, port and login as a SOCKS5 or HTTP profile, run Test proxy, then connect and confirm the exit IP.', null, 'user:pass@host:port');
export const MENU = {
  Product: ['features', 'how', 'download', 'security'],
  Proxy: ['residential', 'static', 'mobile'],
  'Use cases': ['usecases', 'developers', 'teams'],
  Resources: ['resources', 'faq', 'glossary', 'blog'],
  Legal: ['legal', 'sitemap'],
};
export const PAGES = {
  features: { title: 'Features', art: 'phone', lead: 'What the Android app does.', items: [
    s('One-tap connection', 'A single dial starts and stops the connection and shows the exit IP.', 'Before opening a work dashboard, check that the exit IP matches the address your team approved.'),
    s('Saved profiles', 'Keep many servers, search them, mark favourites and return to recent ones.', 'Name profiles by country and job, such as “UK checkout test”.'),
    s('Latency and testing', 'Ping a server or test it before you connect.'),
    s('Import by API key', 'Bring in every proxy on your account from a compatible server in one step.'),
    s('Traffic counters', 'See download and upload totals for the current session.')] },
  how: { title: 'How it works', art: 'globe', lead: 'From your phone to the website.', items: [
    s('1. Android VPN permission', 'Android asks you to approve the connection the first time. The app uses that permission to receive your phone’s traffic.'),
    s('2. Your proxy', 'Traffic is forwarded to the SOCKS5 or HTTP server in the selected profile.'),
    s('3. The destination', 'The website sees the proxy’s address.', 'With a German server selected, a shop that localises by IP should show its German storefront.')] },
  download: { title: 'Install the app', art: 'phone', lead: 'Android 10 or newer.', items: [
    s('Get the file', 'Use the Download early access APK button on the home page.'),
    s('Allow the install', 'Android asks you to allow installs from your browser. Turn it off again afterwards.'),
    s('Connect', 'Open the app, add a profile, tap the dial and approve the connection request.')] },
  security: { title: 'Security', art: 'shield', lead: 'What a proxy protects, and what it does not.', items: [
    s('What changes', 'Sites see the proxy’s address in place of your own.'),
    s('What does not', 'SOCKS5 and HTTP proxies do not add encryption. Use HTTPS sites and apps.', 'A plain http:// page can be read by the proxy operator.'),
    s('Choose your operator carefully', 'Whoever runs the server can see where you connect. Use a provider you trust or your own server.')] },
  developers: { title: 'For developers', art: 'code', lead: 'Test location and network behaviour on a real phone.', items: [
    s('Geo rules', 'Switch profiles to check currency, language and region blocks.', 'Keep a table of country, exit IP, expected price and actual price for each release.'),
    s('Allow lists', 'Connect through a fixed address to reach a staging server that only accepts approved IPs.'),
    s('Failure handling', 'Stop the proxy during a request and confirm your app shows a clear error and recovers.')] },
  teams: { title: 'For teams', art: 'people', lead: 'Consistent setups across several phones.', items: [
    s('Shared naming', 'Agree on profile names so support can tell which server someone is using.'),
    s('Separate logins', 'Where your provider allows it, give each person their own login so one can be removed.', 'When a contractor leaves, delete only their login and nobody else needs a change.')] },
  faq: { title: 'Questions', art: 'globe', lead: 'Short answers.', items: [
    s('Does the app include servers?', 'You add your own proxy or import from your provider account.'),
    s('Do HTTP proxies carry calls?', 'In this app HTTP profiles carry TCP only. Use SOCKS5 for UDP, if your server supports it.'),
    s('Can two VPN apps run together?', 'No. Android allows one at a time.')] },
  glossary: { title: 'Glossary', art: 'code', lead: 'Words you will meet.', items: [
    s('Exit IP', 'The address a website sees.'), s('Latency', 'The delay before a server responds.'),
    s('Rotating', 'The address changes between requests or sessions.'), s('Sticky session', 'The same address is held for a limited time.'),
    s('Allow list', 'Addresses a service agrees to accept.')] },
  sitemap: { title: 'Sitemap', art: 'pin', lead: 'Every page on this site.', items: [] },
  residential: { title: 'Residential IP', art: 'home', lead: 'Addresses that internet providers assign to households.', items: [
    s('What it is', 'Your request leaves from a connection registered to a home internet provider, so a website treats it much like an ordinary visitor. Services usually give you a gateway address and let you choose a country. Each request may get a new address (rotating), or you can hold one for a short session (sticky).'),
    s('Choosing rotating or sticky', 'Rotate when every page is independent, such as checking many public product pages. Use a sticky session when steps depend on each other, such as searching, opening a result and viewing the delivery fee.',
      'A Nairobi shop that ships abroad wants to see its checkout as a visitor in the UK. It picks a UK sticky session, adds an item, and checks that the currency, shipping options and total are right before running UK adverts.'),
    s('What to check before buying', 'Ask how the addresses are sourced and whether the device owners agreed. Compare the price per gigabyte, the countries offered and how long a sticky session lasts. Pages heavy with images and video use data quickly.'),
    byo] },
  static: { title: 'Static Residential IP', art: 'pin', lead: 'A fixed address registered to an internet provider and hosted on a server.', items: [
    s('What it is', 'Also called an ISP proxy. The address is registered to an internet provider but runs on data centre hardware, so it stays online and keeps the same number for as long as you rent it.'),
    s('When a fixed address helps', 'Some services allow access only from listed addresses, or ask for extra checks when your location keeps changing. A fixed address makes your sign-ins predictable.',
      'A small team manages its own company dashboard, which only accepts approved addresses. They add one static IP to the allow list, and each member connects through it, whether they work from Mombasa or Kisumu.'),
    s('Limits', 'One address does not spread load, and if a site blocks it you need a replacement. It does not make an account exempt from that site’s rules.'),
    byo] },
  mobile: { title: 'Mobile IP', art: 'tower', lead: 'Addresses from mobile carriers on 4G and 5G networks.', items: [
    s('What it is', 'Traffic leaves through a carrier’s network. Carriers often put many customers behind one public address, so the address you see can be shared and can change.'),
    s('Testing on a real network type', 'Pages and apps may behave differently for mobile carrier visitors, for example showing a data-saver page or a carrier offer.',
      'A developer adds a lighter checkout for mobile users. Before release, she connects through a mobile address in the target country, loads the checkout, and confirms the light version appears and payment still completes.'),
    s('Trade-offs', 'This is usually the most expensive type and can be slower than the others. Choose it only when the mobile network itself matters to your test.'),
    byo] },
  usecases: { title: 'Use cases', art: 'globe', lead: 'Worked examples, from the problem to the check.', items: [
    s('Testing your own site from abroad', 'Connect through the target country, open the site in a private window, then check language, currency, prices and blocked content. Note the exit IP beside each result so you can repeat it.',
      'A booking site shows shillings to everyone. Testing through a German address reveals that the euro option never appears, so the team fixes its location rule.'),
    s('Verifying adverts', 'View the page where you bought space, from the place you targeted. Do not click your own adverts, because that distorts the figures and breaks advert network rules.',
      'A school advertises intake dates to visitors in Uganda. A Ugandan exit address lets staff confirm that the right banner and link are showing.'),
    s('Comparing public prices', 'Collect only public pages, go slowly, and respect each site’s terms. Prefer an official API where one exists.',
      'A trader records the public price of the same phone on three regional stores once a day, instead of hundreds of times a minute.'),
    s('Using public Wi-Fi', 'Sites see the proxy address instead of the network’s. SOCKS5 and HTTP proxies do not add encryption by themselves, so keep using HTTPS sites.',
      'At a hostel, a student routes her phone through her own server and checks that the exit IP changed before browsing.')] },
  resources: { title: 'Resources', art: 'code', lead: 'Setup, testing and troubleshooting.', items: [
    s('Add a proxy in the app', 'Open Profiles, tap the plus button, choose SOCKS5 or HTTP, paste into Quick setup and save. Then use Test proxy in the profile menu.', null,
      'user:pass@proxy.example.com:1080\nproxy.example.com:1080:user:pass\nsocks5://user:pass@proxy.example.com:1080'),
    s('Test from a computer', 'The reply should show the proxy’s address, not yours. The h in socks5h sends hostname lookups through the proxy.', null,
      'curl -x socks5h://user:pass@proxy.example.com:1080 https://api.ipify.org\ncurl -x http://user:pass@proxy.example.com:8080 https://api.ipify.org'),
    s('Use it in Python', 'Install the SOCKS extra first with pip install "requests[socks]".', null,
      'import requests\n\nproxy = "socks5h://user:pass@proxy.example.com:1080"\nr = requests.get("https://api.ipify.org",\n                 proxies={"http": proxy, "https": proxy}, timeout=20)\nprint(r.text)'),
    s('When it fails', 'A timeout usually means a wrong host or port, or a proxy that is down. A rejected login means checking the username, password and any allowed-address setting. If it connects but one site fails, the site or provider may be blocking it.')] },
  blog: { title: 'Blog', art: 'globe', lead: 'Longer explanations of how proxies work.', items: [
    s('SOCKS5 or HTTP: which should you pick?', 'An HTTP proxy understands web requests, and uses the CONNECT method to open a tunnel for HTTPS. SOCKS5 works at a lower level and forwards connections without caring what is inside, including UDP when the server supports it. For a whole phone, SOCKS5 is usually the better choice.',
      'Voice and video calls often rely on UDP. In this app, HTTP profiles carry TCP only, so a call that works on SOCKS5 may struggle on HTTP.'),
    s('Proxy or VPN: what is the difference?', 'A typical VPN encrypts traffic between your device and its server. A SOCKS5 or HTTP proxy mainly changes where your traffic appears to come from. This app uses Android’s VPN feature to send traffic to your proxy, which does not add encryption to that journey.',
      'On an HTTPS site the page contents stay encrypted. On a plain HTTP site, the proxy operator and others along the path may read them.'),
    s('Why free proxy lists are a risk', 'You rarely know who runs a listed server or why it is free. The operator can log where you go and change unencrypted pages. Addresses also disappear without notice. Never sign in to banking or M-Pesa services through one.')] },
  legal: { title: 'Legal', art: 'shield', lead: 'A plain summary. This is a draft and needs legal review.', items: [
    s('Acceptable use', 'You may not use the service for fraud, spam, credential guessing, attacks on systems, access without permission, or anything unlawful.',
      'Allowed: load-checking a server you own, within your host’s rules. Not allowed: the same against someone else’s server without written permission.'),
    s('Your responsibility', 'Follow the law where you and the destination are, and the terms of each site. A proxy does not make prohibited activity permitted.'),
    s('Privacy and full terms', 'The privacy policy and terms of use linked at the bottom of this page are the governing documents.')] },
};

for (const [key, list] of Object.entries(MORE)) PAGES[key].items.push(...list.map(([h, t, e]) => s(h, t, e)));
