const s = (h, t) => ({ h, t });
export const MENU = {
  Proxy: ['residential', 'static', 'mobile'],
  'Use cases': ['usecases'],
  Resources: ['resources'],
  Blog: ['blog'],
  Legal: ['legal'],
};
export const PAGES = {
  residential: { title: 'Residential IP', art: 'home', lead: 'Addresses that internet providers assign to households.', items: [
    s('Good for', 'Checking how a site or advert appears to home users in another place.'),
    s('Trade-off', 'Speed varies, and plans are usually priced by the gigabyte.'),
    s('Availability', 'Coming soon. Email us to hear when it opens.')] },
  static: { title: 'Static Residential IP', art: 'pin', lead: 'A fixed address registered to an internet provider and hosted on a server.', items: [
    s('Good for', 'Accounts you own that expect you to sign in from the same place.'),
    s('Trade-off', 'You keep one address, so it does not rotate.'),
    s('Availability', 'Coming soon. Email us to hear when it opens.')] },
  mobile: { title: 'Mobile IP', art: 'tower', lead: 'Addresses from mobile carriers on 4G and 5G networks.', items: [
    s('Good for', 'Testing how your app or site behaves on a mobile network.'),
    s('Trade-off', 'Usually the most costly type, and many people can share one address.'),
    s('Availability', 'Coming soon. Email us to hear when it opens.')] },
  usecases: { title: 'Use cases', art: 'home', lead: 'Everyday jobs a proxy helps with.', items: [
    s('App and site testing', 'See your own product the way a visitor in another location does.'),
    s('Advert checks', 'Confirm that your adverts show correctly where you paid for them.'),
    s('Price research', 'Compare publicly listed prices across regions, within each site’s rules.'),
    s('Privacy on shared Wi-Fi', 'Sites see the proxy address instead of yours. A proxy alone does not promise encryption.')] },
  resources: { title: 'Resources', art: 'pin', lead: 'Short guides for setting up.', items: [
    s('Quick setup formats', 'Paste user:pass@host:port, host:port:user:pass or socks5://user:pass@host:port.'),
    s('Connected but pages fail', 'Test the proxy from the profile menu, then check the login and port.'),
    s('Only one VPN at a time', 'Starting another VPN app on Android disconnects this one.')] },
  blog: { title: 'Blog', art: 'tower', lead: 'Plain explanations of how proxies work.', items: [
    s('SOCKS5 or HTTP?', 'SOCKS5 can carry TCP and UDP. HTTP proxies are used here for TCP only. Choose SOCKS5 if your provider offers it.'),
    s('Why free proxy lists are risky', 'You do not know who runs them. An operator can watch or alter traffic that is not encrypted.'),
    s('Static or rotating?', 'Pick static when a service should recognise you. Pick rotating when each request can come from a new address.')] },
  legal: { title: 'Legal', art: 'pin', lead: 'The rules for using the service.', items: [
    s('Acceptable use', 'No fraud, spam, attacks or access to systems without permission.'),
    s('Your responsibility', 'Follow the law where you are and the terms of the sites you visit.')] },
};
