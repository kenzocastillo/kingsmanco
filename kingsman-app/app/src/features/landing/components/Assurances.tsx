import Reveal from "../../components/ui/Reveal";

const items = [
  {
    title: "Secure checkout",
    body: "Payments run through Stripe. Your card details never touch our servers.",
  },
  {
    title: "One-tap sign in",
    body: "Sign in with Google. No new password to forget.",
  },
  {
    title: "Every order, on record",
    body: "Follow each order from paid to delivered, right from your account.",
  },
  {
    title: "Small runs",
    body: "We cut in limited quantities. When a piece is gone, it's gone.",
  },
];

export default function Assurances() {
  return (
    <section className="border-y border-hairline">
      <ul className="mx-auto grid max-w-400 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <li
            key={item.title}
            className="bg-paper px-5 py-10 md:px-10 md:py-14"
          >
            <Reveal delay={i * 0.06}>
              <p className="eyebrow tabular text-stone">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-6 text-2xl leading-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {item.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
