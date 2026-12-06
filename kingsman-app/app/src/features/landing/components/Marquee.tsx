const items = [
  "Half-canvassed construction",
  "Worsted, flannel & tweed",
  "Cut close, built slow",
  "Secure checkout by Stripe",
  "Collection Nº 01",
];

export default function Marquee() {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="font-display whitespace-nowrap px-8 text-2xl font-light italic md:px-12 md:text-3xl">
            {item}
          </span>
          <span aria-hidden className="block size-1.5 rotate-45 bg-oxblood" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative flex overflow-hidden border-y border-hairline py-5 md:py-6">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
