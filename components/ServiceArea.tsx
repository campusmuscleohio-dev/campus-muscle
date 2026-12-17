import Image from "next/image";
export default function ServiceArea() {
  const areas = [
    "Downtown Columbus",
    "Short North",
    "German Village",
    "Clintonville",
    "Grandview Heights",
    "Upper Arlington",
    "Westerville",
    "Dublin",
    "Powell",
    "Delaware",
    "Worthington",
    "Hilliard",
  ];
  return (
    <>
      <section className="ink">
        <div className="wrap pad split">
          <div>
            <div className="kicker">Meet the crew</div>
            <h2>
              Local students.
              <br />
              Real muscle.
            </h2>
            <p>
              We’re a student-owned moving and junk removal crew based in
              Columbus. We help neighbors tackle everything from dorm move-outs
              to full house cleanouts.
            </p>
            <p>Fully insured · Same-day service available</p>
          </div>
          <Image
            src="/cm-pics/IMG_3293.jpeg"
            width={1320}
            height={1751}
            alt="Campus Muscle team members in red shirts on site"
            sizes="(max-width:759px) 90vw, 42vw"
          />
        </div>
      </section>
      <section id="area" className="wrap pad split">
        <div>
          <div className="kicker">Service area</div>
          <h2>Columbus &amp; suburbs</h2>
          <strong>Monday – Sunday · 7 AM – 9 PM</strong>
          <p>
            Outside these areas or need emergency service after hours?{" "}
            <a href="tel:+16145003420">Call us to check availability.</a>
          </p>
        </div>
        <ul>
          {areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
