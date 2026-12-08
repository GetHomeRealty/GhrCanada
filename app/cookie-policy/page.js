import { site, fullAddress } from '@/lib/site';

export const metadata = {
  title: { absolute: 'Cookie Policy' },
  description: 'How Get Home Realty uses cookies and similar technologies on gethomerealty.ca.',
  alternates: { canonical: '/cookie-policy' },
};

// Same text and plain layout as the current Cookie Policy page. Fixed from the
// live copy: the cut-off "What are cookies?" paragraph, the doubled phone
// prefix, and the contact details (now read from lib/site.js).
const html = `<h1>COOKIE POLICY</h1>
<p>Last updated: December 15, 2020</p>
<p>This Cookie Policy explains how Get Home Realty ("Company", "we", "us", and "our") uses cookies and similar technologies to recognize you when you visit our websites at ${site.url}, ("Websites"). It explains what these technologies are and why we use them, as well as your rights to control our use of them.</p>
<p>In some cases we may use cookies to collect personal information, or that becomes personal information if we combine it with other information.</p>
<h3>What are cookies?</h3>
<p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>
<p>Cookies set by the website owner (in this case, Get Home Realty) are called "first party cookies". Cookies set by parties other than the website owner are called "third party cookies". Third party cookies enable third party features or functionality to be provided on or through the website (e.g. like advertising, interactive content and analytics). The parties that set these third party cookies can recognize your computer both when it visits the website in question and also when it visits certain other websites.</p>
<h3>Why do we use cookies?</h3>
<p>We use first and third party cookies for several reasons. Some cookies are required for technical reasons in order for our Websites to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Websites for advertising, analytics and other purposes. This is described in more detail below.</p>
<p>The specific types of first and third party cookies served through our Websites and the purposes they perform are described below (please note that the specific cookies served may vary depending on the specific Online Properties you visit).</p>
<p>Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser.</p>
<p>We use both Session and Persistent Cookies for the purposes set out below:</p>
<ul>
<li><p><strong>Necessary / Essential Cookies</strong></p><p>Type: Session Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.</p></li>
<li><p><strong>Cookies Policy / Notice Acceptance Cookies</strong></p><p>Type: Persistent Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies identify if users have accepted the use of cookies on the Website.</p></li>
<li><p><strong>Functionality Cookies</strong></p><p>Type: Persistent Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.</p></li>
</ul>
<h3>Other tracking technologies</h3>
<p>Cookies are not the only way to recognize or track visitors to a website. We may use other, similar technologies from time to time, like web beacons (sometimes called "tracking pixels" or "clear gifs"). These are tiny graphics files that contain a unique identifier that enable us to recognize when someone has visited our Websites or opened an e-mail including them. This allows us, for example, to monitor the traffic patterns of users from one page within a website to another, to deliver or communicate with cookies, to understand whether you have come to the website from an online advertisement displayed on a third-party website, to improve site performance, and to measure the success of e-mail marketing campaigns. In many instances, these technologies are reliant on cookies to function properly, and so declining cookies will impair their functioning.</p>
<h3>Targeted advertising</h3>
<p>Third parties may serve cookies on your computer or mobile device to serve advertising through our Websites. These companies may use information about your visits to this and other websites in order to provide relevant advertisements about goods and services that you may be interested in. They may also employ technology that is used to measure the effectiveness of advertisements. This can be accomplished by them using cookies or web beacons to collect information about your visits to this and other sites in order to provide relevant advertisements about goods and services of potential interest to you. The information collected through this process does not enable us or them to identify your name, contact details or other details that directly identify you unless you choose to provide these.</p>
<h3>Cookie Policy Update</h3>
<p>We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.</p>
<h3>Contact Us</h3>
<p>If you have any questions about this Cookie Policy, You can contact us:</p>
<ul>
<li><p>By email: <a href="mailto:${site.email}">${site.emailLabel}</a></p></li>
<li><p>By visiting this page on our website: <a href="/contact">${site.url}/contact</a></p></li>
<li><p>By phone number: <a href="${site.phoneHref}">${site.phone}</a></p></li>
<li><p>By address: ${fullAddress}</p></li>
</ul>`;

export default function CookiePolicy() {
  return <article className="rich rich-legal px-3 pb-[50px] pt-6 text-[15px] leading-6" dangerouslySetInnerHTML={{ __html: html }} />;
}
