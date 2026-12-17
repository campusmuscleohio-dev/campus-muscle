import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Star } from "lucide-react";
import Image from "next/image";

export function Actions() {
  return (
    <div className="actions">
      <Link className="cta" href="/quote">
        Get a free quote <ArrowUpRight />
      </Link>
      <a className="call" href="tel:+16145003420">
        <Phone size={18} />
        614-500-3420
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="wrap intro">
      <div>
        <div className="kicker">
          <MapPin size={18} /> Columbus, Ohio &amp; suburbs
        </div>
        <h1>
          Moving help
          <br />
          <em>&amp; junk removal</em>
        </h1>
        <p>
          Student-owned and operated in Columbus. From a single couch to a whole
          apartment, we do the heavy lifting.
        </p>
        <Actions />
        <div className="rating">
          <span>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </span>
          <strong>4.8/5</strong> average rating
        </div>
      </div>
      <figure>
        <Image
          src="/cm-pics/IMG_3295.jpeg"
          alt="Two Campus Muscle movers wrapping furniture in a garage"
          width={1320}
          height={1283}
          priority
          sizes="(max-width: 759px) 92vw, 46vw"
        />
        <svg
          className="seal"
          viewBox="0 0 120 120"
          aria-label="Student owned and operated"
          role="img"
        >
          <circle cx="60" cy="60" r="59" fill="currentColor" />
          <defs>
            <path
              id="ring"
              d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0"
            />
          </defs>
          <text fill="white" fontSize="12" fontWeight="800" letterSpacing="1.6">
            <textPath href="#ring" textLength="269">
              STUDENT OWNED ★ STUDENT OPERATED ★{" "}
            </textPath>
          </text>
          <path
            fill="white"
            d="M60 27 68 50 93 50 73 65 81 89 60 74 39 89 47 65 27 50 52 50Z"
          />
        </svg>
      </figure>
    </section>
  );
}
