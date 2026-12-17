import Image from "next/image";
const services = [
  {
    title: "Moving help",
    src: "3288",
    alt: "Crew carrying wrapped furniture up a truck ramp",
    items: [
      "Apartment and house moves",
      "Truck loading and unloading",
      "Furniture moving and small moves",
    ],
  },
  {
    title: "Junk removal",
    src: "3296",
    alt: "Crew clearing yard debris into a trailer",
    items: [
      "Full-service junk removal",
      "Garage, basement and dorm cleanouts",
      "Curbside and single-item pickup",
    ],
  },
];
export default function ServicesGrid() {
  return (
    <section className="paper" id="services">
      <div className="wrap pad">
        <div className="kicker">Our services</div>
        <h2>What can we take off your hands?</h2>
        <div className="jobs">
          {services.map((s) => (
            <article key={s.src}>
              <Image
                src={"/cm-pics/IMG_" + s.src + ".jpeg"}
                width={440}
                height={580}
                sizes="(max-width: 999px) 45vw, 250px"
                alt={s.alt}
              />
              <div>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
