import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="bar">
          <Link className="brand" href="/">
            <Image
              src="/cm_logo_trans.png"
              width={115}
              height={95}
              alt="Campus Muscle"
            />
          </Link>
          <a
            href="https://www.instagram.com/campus.muscle/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
          <a
            href="https://www.facebook.com/p/Campus-Muscle-61579305714924/"
            target="_blank"
            rel="noreferrer"
          >
            Facebook ↗
          </a>
        </div>
        <small>© {new Date().getFullYear()} Campus Muscle · Columbus, OH</small>
      </div>
    </footer>
  );
}
