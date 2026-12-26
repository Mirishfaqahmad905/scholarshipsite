import React from 'react';
import { Link } from 'react-router-dom';

const Shell: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <nav className="text-xs mb-4 opacity-70"><Link to="/">Home</Link> {' / '} {title}</nav>
    <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-4 text-sm leading-relaxed text-slate-700 shadow-sm">
      <h1 className="text-3xl font-black text-slate-900">{title}</h1>
      <p className="text-slate-500">Last updated: December 26, 2026. Global Scholarship Portal is operated by Mir Ishfaq Ahmad, Dir Lower, Khyber Pakhtunkhwa, Pakistan. Contact: <a className="underline" href="mailto:techhub905@gmail.com">techhub905@gmail.com</a></p>
      {children}
      <p className="pt-4 text-xs">Related pages: <Link className="underline" to="/about">About</Link> · <Link className="underline" to="/contact">Contact</Link> · <Link className="underline" to="/privacy">Privacy Policy</Link> · <Link className="underline" to="/terms">Terms</Link> · <Link className="underline" to="/disclaimer">Disclaimer</Link> · <Link className="underline" to="/editorial-policy">Editorial Policy</Link></p>
    </article>
  </main>
);
const H: React.FC<{ children: React.ReactNode }> = ({ children }) => <h2 className="text-base font-bold text-slate-900 pt-3">{children}</h2>;

export const PrivacyPage: React.FC = () => (
  <Shell title="Privacy Policy">
    <p>This policy explains what Global Scholarship Portal collects, why, and the choices you have. We are an independent scholarship directory and guide site, not a university or government body.</p>
    <H>Information you give us</H><p>If you email us, use a contact form, join alerts, or request help, we receive the details you send, such as your name, email address, phone or WhatsApp number, study background, and message. Please do not send passwords or sensitive identity documents unless we specifically need them for a service you requested and a secure route has been agreed.</p>
    <H>Information collected automatically</H><p>Our hosting and analytics tools may record standard technical data such as IP address, browser and device type, pages visited, referring page, and approximate location derived from IP address. This helps us keep the site secure, fix errors, and understand which guides students find useful.</p>
    <H>Cookies and Google AdSense advertising</H><p>We may use cookies and local storage for preferences, saved items, security, and measurement. This site may display advertising served by Google AdSense. Google and its partners may use cookies, including the DoubleClick cookie, to show ads based on your visits to this and other websites, measure performance, and cap ad frequency. You can opt out of personalised ads at adssettings.google.com, read how Google uses partner-site data at policies.google.com/technologies/partner-sites, and block or delete cookies in your browser settings. Where the law requires consent for advertising or analytics cookies, those technologies are used only in line with the choices presented to you.</p>
    <H>How we use information</H><p>We use contact details to reply, provide requested assistance, and send alerts you subscribed to. Technical data is used for security, debugging, and improving content. We do not sell personal data to advertisers or scholarship agents.</p>
    <H>Sharing and external sites</H><p>Service providers that host the site, deliver email, or serve ads process limited data on our behalf or as independent controllers under their own policies. Scholarship listings link to official university and ministry portals; once you leave this site, that organisation's privacy policy applies and your application data goes to them, not to us.</p>
    <H>Retention, security, and your rights</H><p>We keep inquiry records only as long as needed for support and legal obligations, limit access to the site operator, and use reasonable safeguards. You may request access, correction, or deletion of personal information you sent us, or unsubscribe from alerts, by writing to techhub905@gmail.com. We may verify your identity before acting on a request.</p>
    <H>Children and changes</H><p>Students who are minors should use the site with a parent or guardian where local law requires it. If this policy changes, the new version and date will be posted on this page.</p>
  </Shell>
);

export const TermsPage: React.FC = () => (
  <Shell title="Terms of Service">
    <p>By using Global Scholarship Portal you accept these terms. We publish scholarship listings and application guidance; we do not award scholarships, admissions, or visas and we are not an official portal for any institution named here.</p>
    <H>Fair use of the site</H><p>Use the directory for your own study research. Do not scrape it in bulk, copy our guides onto another site, present our summaries as official announcements, or use our contact channels for spam or fraudulent applications.</p>
    <H>Official rules prevail</H><p>Eligibility, deadlines, funding, and documents are set by the awarding institution and can change each cycle. Confirm everything on the official portal linked from a listing before you apply or pay any fee.</p>
    <H>Honest applications</H><p>Any help we provide with CVs, statements, or portal steps is guidance and editing support. You must review your application and submit only truthful information and genuine documents. We may refuse work involving falsification or impersonation.</p>
    <H>Services and advertising</H><p>Optional paid help, if offered, is agreed in writing before work starts and never guarantees an award. The site may carry Google AdSense or clearly labelled sponsored material; advertisers do not control our listings or guides.</p>
    <H>Liability and updates</H><p>Content is provided as-is despite our verification efforts. To the extent permitted by law we are not liable for changed criteria, missed deadlines, or third-party decisions. We may revise these terms and will date the latest version above. Questions: techhub905@gmail.com.</p>
  </Shell>
);

export const DisclaimerPage: React.FC = () => (
  <Shell title="Disclaimer">
    <p>Our articles are original educational guidance written to help students compare opportunities and prepare applications. They are not legal, immigration, financial, or individual admissions advice.</p>
    <H>No official affiliation</H><p>Unless a page states otherwise, we are not affiliated with or endorsed by the universities, governments, embassies, or foundations we describe. Their names and trademarks remain theirs and are used only to identify each program.</p>
    <H>Check the primary source</H><p>Deadlines and requirements are revised frequently, sometimes with little notice. Always rely on the official call and portal, watch the time zone for closing dates, and be wary of anyone promising a guaranteed scholarship for a fee.</p>
    <H>Links, ads, and corrections</H><p>External links and labelled advertising are provided for convenience and do not imply endorsement; we do not control those sites. If you spot an error, email techhub905@gmail.com with our page address and the official source so we can review and correct it.</p>
  </Shell>
);

export const EditorialPolicyPage: React.FC = () => (
  <Shell title="Editorial Policy">
    <p>Global Scholarship Portal is edited by Mir Ishfaq Ahmad, a computer science lecturer and developer in Khyber Pakhtunkhwa, Pakistan. This page explains how we produce listings and guides so readers can trust, check, and challenge our work.</p>
    <H>Original writing</H><p>We write our own summaries, comparisons, document checklists, and preparation advice. We do not republish official announcements word for word or copy other scholarship blogs. Each listing links to the primary source so you can read the authoritative version.</p>
    <H>How a listing is verified</H><p>Before publication we check the awarding body, degree level, eligible nationalities, funding coverage, opening and closing dates, language requirements, required documents, and the official application link. Opportunities past their deadline should be marked closed or removed from open collections, not promoted as available.</p>
    <H>Sources we trust</H><p>Government, university, and foundation portals and their official call documents come first. Agent posts, forwarded messages, and social media are treated as leads to investigate, never as proof.</p>
    <H>Corrections and independence</H><p>Reader corrections are checked against the primary source and applied when supported. Advertising, including Google AdSense, and any paid application help do not buy ranking, favourable coverage, or a scholarship outcome. Send corrections to techhub905@gmail.com.</p>
  </Shell>
);
