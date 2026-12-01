import BloomField from "./components/BloomField";

const about = [
  {
    title: "Consulting & Business Expertise",
    text: "Nearly six years at McKinsey & Company, collaborating with global consulting teams and delivering thousands of executive-ready presentations, transforming complex data into compelling business insights.",
  },
  {
    title: "Strategy & Analytical Thinking",
    text: "Skilled in structured problem-solving, data visualization, rapid decision-making, and delivering high-quality solutions under tight deadlines across international time zones.",
  },
  {
    title: "Business Meets Technology",
    text: "Pursuing an MS in Information Technology at Clark University (2026), specializing in Product Development, Business Analysis, Marketing, and Data-Driven Marketing Management, with technical skills in Python, SQL, and data analytics.",
  },
];

const EMAIL = "deepikagowdabt@gmail.com";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <BloomField />

        <div className="md:pt-[28px]">
          <h2 className="font-display mb-12 text-5xl text-blossom md:text-6xl">About Me</h2>
          <p className="font-display mb-12 max-w-[42rem] text-3xl leading-snug text-foreground md:text-4xl">
  I'm passionate about building things that focus on user experience, and about automating the everyday, in tech and in daily life.
</p><ul className="max-w-[42rem] space-y-10">
            {about.map((item) => (
              <li key={item.title}>
                <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-12 inline-flex cursor-pointer items-center gap-3 rounded-full border border-blossom px-5 py-3 text-blossom transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-blossom hover:text-background hover:shadow-[0_10px_28px_-8px_rgba(241,167,174,0.55)] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blossom"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {EMAIL}
          </a>
        </div>
      </section>
    </main>
  );
}