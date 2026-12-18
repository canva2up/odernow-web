import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/Sections";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = gate({ title: "Contact", description: "New business enquiries, merchant support and partnership enquiries for OderNow.", alternates: { canonical: "/contact/" } });

const routes = [
  { t: "New business enquiry", d: "Exploring OderNow for your restaurant, café, kitchen or hotel." },
  { t: "Merchant support", d: "Already onboarded? Use the support route. Never share passwords in a message." },
  { t: "Partnership enquiry", d: "Hardware, integration or channel partnership ideas." },
];

export default function Contact() {
  return (
    <>
      <PageHero variant="type" eyebrow="Contact" title="Three ways in. Choose the one that fits." lede="Separate routes for prospects, merchants and partners, so each message reaches the right people once the approved channels are connected." />
      <section className="section" aria-labelledby="c-h">
        <div className="container contact-grid">
          <div>
            <SectionHead eyebrow="Routes" title={<span id="c-h">Who are you contacting us as?</span>} />
            <div className="contact-routes">
              {routes.map((r) => <Reveal key={r.t} className="contact-route"><b>{r.t}</b><p>{r.d}</p></Reveal>)}
            </div>
            <p className="fine">We don't publish response times or phone numbers here until they are approved. Support channels are confirmed during onboarding. See <Link className="link-btn" href="/support/">Support</Link>. For the website operator and privacy grievances, see <Link className="link-btn" href="/legal/contact/">Operator and grievances</Link>.</p>
          </div>
          <EnquiryForm showKinds />
        </div>
      </section>
    </>
  );
}
