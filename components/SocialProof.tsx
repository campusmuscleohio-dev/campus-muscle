export default function SocialProof() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Short North, Columbus",
      text: "These guys were awesome! Cleaned out my entire basement in 2 hours. They were very professional and fun to talk to.",
      rating: 5,
    },
    {
      name: "Mike Johnson",
      location: "Dublin, OH",
      text: "Cool dudes. Showed up on time. Did a nice job. I would definitely recommend.",
      rating: 5,
    },
    {
      name: "Jennifer Chen",
      location: "German Village",
      text: "Quick response, affordable pricing, and they worked around my schedule. Mikey and his team were able to remove everything in short order. Highly recommend!",
      rating: 5,
    },
  ];

  const stats = [
    { number: "4.8★", label: "Average Rating" },
    { number: "24hr", label: "Response Time" },
    { number: "100%", label: "On Time Arrival" },
    { number: "100%", label: "Satisfaction Rate" },
  ];
  return (
    <section className="paper" id="reviews">
      <div className="wrap pad">
        <div className="kicker">Customer reviews</div>
        <h2>From our neighbors</h2>
        <div className="reviews">
          {testimonials.map((t) => (
            <blockquote key={t.name}>
              <span>{"★".repeat(t.rating)}</span>
              <p>“{t.text}”</p>
              <strong>{t.name}</strong>
              <small>{t.location}</small>
            </blockquote>
          ))}
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <h3>{s.number}</h3>
              {s.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
