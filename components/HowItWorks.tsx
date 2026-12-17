import Image from "next/image";
export default function HowItWorks() {
  return (
    <section id="process" className="wrap pad split">
      <Image
        src="/cm-pics/IMG_3292.jpeg"
        width={1320}
        height={2050}
        sizes="(max-width:759px) 90vw, 40vw"
        alt="Two movers securing protective blankets around furniture"
      />
      <div>
        <div className="kicker">How it works</div>
        <h2>From quote to done</h2>
        <ol>
          {[
            [
              "Request a free quote",
              "Call or send the details online. Photos help us see what needs moving.",
            ],
            [
              "Pick a time",
              "We’ll work around your schedule. Same-day and next-day slots are often available.",
            ],
            [
              "Leave the lifting to us",
              "We’ll load, move or haul away your items and leave the space clear.",
            ],
          ].map(([title, copy], i) => (
            <li key={title}>
              <b>0{i + 1}</b>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
