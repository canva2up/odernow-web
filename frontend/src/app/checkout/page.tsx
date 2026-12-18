import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { Checkout } from "@/components/commercial/Checkout";

export const metadata: Metadata = gate({ title: "Checkout preview", description: "Simulated OderNow checkout preview. No account, payment or data is created.", alternates: { canonical: "/checkout/" } });

export default function CheckoutPage() {
  return (
    <section className="section co-page">
      <div className="container">
        <p className="eyebrow">Checkout · private preview</p>
        <h1 className="page-title co-title">Buy OderNow.</h1>
        <p className="notice co-banner" data-testid="checkout-banner">Simulated checkout with fictional data and review prices. Nothing you enter is sent anywhere: your progress is kept only in this browser tab, so you can read an agreement and come back. No account is created and no payment is taken. <Link className="link-btn" href="/pricing/">Back to pricing</Link></p>
        <Checkout />
      </div>
    </section>
  );
}
