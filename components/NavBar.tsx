import Link from "next/link";
import { Phone } from "lucide-react";
export default function NavBar() {
  return (
    <header>
      <div className="wrap bar">
        <Link className="brand" href="/">
          CAMPUS <span>MUSCLE</span>
        </Link>
        <nav>
          <Link href="/#services">Services</Link>
          <Link href="/#process">How it works</Link>
          <Link href="/#area">Service area</Link>
          <Link href="/#reviews">Reviews</Link>
        </nav>
        <a className="call" href="tel:+16145003420">
          <Phone size={18} fill="currentColor" />
          614-500-3420
        </a>
      </div>
    </header>
  );
}
