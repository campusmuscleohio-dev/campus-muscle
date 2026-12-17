import Link from "next/link";
export default function QuotePageHero() {
  return (
    <div className="quoteIntro">
      <Link href="/">← Back to home</Link>
      <h1>
        Get a free <em>quote</em>
      </h1>
      <p>Tell us about the job. We’ll get back to you within 24 hours.</p>
    </div>
  );
}
