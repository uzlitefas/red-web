import { useState } from "react";
import { Play, ExternalLink, Code2, Info } from "lucide-react";

const TOPICS = [
  {
    key: "React",
    title: "React",
    color: "from-rose-600 to-red-600",
    desc: "React — UI yaratish uchun komponentga asoslangan kutubxona. Har bir UI bo‘lagi mustaqil komponent sifatida yoziladi va qayta ishlatiladi.",
    example: `function Button({ label }) {\n  return <button onClick={() => alert('Hello React!')}>{label}</button>;\n}\n\nexport default function App(){\n  return <Button label=\"Click me\" />;\n}`,
    videoId: "bMknfKXIFA8",
    resources: [
      { label: "Rasmiy Docs", href: "https://react.dev/" },
      { label: "React Patterns", href: "https://reactpatterns.com/" },
    ],
  },
  {
    key: "JavaScript",
    title: "JavaScript",
    color: "from-red-600 to-red-700",
    desc: "JavaScript — brauzer va Node.js muhitida ishlaydigan til. DOM bilan ishlash, asinxron kod, funksiya va obyektlarga boy ekotizim.",
    example: `const sum = (a, b) => a + b;\nconsole.log(sum(2, 3)); // 5\n\nasync function getData(){\n  const res = await fetch('/api');\n  return res.json();\n}`,
    videoId: "PkZNo7MFNFg",
    resources: [
      {
        label: "MDN JS",
        href: "https://developer.mozilla.org/docs/Web/JavaScript",
      },
      {
        label: "You Don't Know JS",
        href: "https://github.com/getify/You-Dont-Know-JS",
      },
    ],
  },
  {
    key: "HTML",
    title: "HTML",
    color: "from-rose-500 to-red-600",
    desc: "HTML — veb sahifa tuzilmasi. Semantik teglar (header, main, footer) SEO va kirish imkoniyati uchun muhim.",
    example: `<!DOCTYPE html>\n<html lang=\"uz\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <title>Salom HTML</title>\n  </head>\n  <body>\n    <h1>Salom, dunyo!</h1>\n  </body>\n</html>`,
    videoId: "qz0aGYrrlhU",
    resources: [
      {
        label: "MDN HTML",
        href: "https://developer.mozilla.org/docs/Web/HTML",
      },
      { label: "HTML Reference", href: "https://htmlreference.io/" },
    ],
  },
  {
    key: "CSS",
    title: "CSS",
    color: "from-red-500 to-rose-600",
    desc: "CSS — uslublar. Flexbox, Grid, responsive dizayn va o‘zgaruvchilar (custom properties) bilan moslashuvchan bezash.",
    example: `:root{ --brand: #ef4444; }\n.container{ display: grid; gap: 1rem; }\n.btn{ background: var(--brand); color: #fff; padding: .75rem 1rem; border-radius: .75rem; }`,
    videoId: "1Rs2ND1ryYc",
    resources: [
      { label: "MDN CSS", href: "https://developer.mozilla.org/docs/Web/CSS" },
      { label: "CSS Tricks", href: "https://css-tricks.com/" },
    ],
  },
  {
    key: "Nest",
    title: "NestJS",
    color: "from-red-600 to-rose-700",
    desc: "NestJS — Node.js uchun TypeScript asosidagi backend freymvork. Modular arxitektura, dekoratorlar va DI bilan qulay.",
    example: `@Controller('users')\nexport class UsersController {\n  constructor(private readonly service: UsersService) {}\n  @Get() findAll(){ return this.service.findAll(); }\n}`,
    videoId: "wqhNoDE6pb4",
    resources: [
      { label: "Nest Docs", href: "https://docs.nestjs.com/" },
      {
        label: "Awesome Nest",
        href: "https://github.com/nestjs/awesome-nestjs",
      },
    ],
  },
  {
    key: "Next",
    title: "Next.js",
    color: "from-rose-600 to-pink-700",
    desc: "Next.js — React uchun SSR/SSG va App Router bilan zamonaviy full-stack platforma.",
    example: `export default function Page(){\n  return <main className=\"p-6\">Hello Next.js!</main>;\n}`,
    videoId: "Y6KDk5iyrYE",
    resources: [
      { label: "Next Docs", href: "https://nextjs.org/docs" },
      {
        label: "Awesome Next.js",
        href: "https://github.com/unicodeveloper/awesome-nextjs",
      },
    ],
  },
];

export default function TechTabsWithVideo() {
  const [active, setActive] = useState(TOPICS[0].key);
  const current = TOPICS.find((t) => t.key === active) ?? TOPICS[0];

  return (
    <div className="min-h-screen overflow-clip bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-800 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Texnologiyalar taqqoslovi
          </h1>
          <p className="text-neutral-300 mt-3 max-w-3xl text-lg">
            Yuqoridan mavzuni tanlang. Pastdagi katta konteynerda tavsif, kod va
            video chiqadi.
          </p>

          <div className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-gradient-to-tr from-red-500/40 to-rose-400/20 blur-2xl" />
        </div>

        <div className="flex flex-wrap gap-4 pb-2 mb-8">
          {TOPICS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`shrink-0 px-6 py-3 rounded-2xl text-base font-semibold transition 
                bg-gradient-to-r ${t.color} 
                ${
                  active === t.key
                    ? "ring-4 ring-red-400 shadow-2xl shadow-red-900/40"
                    : "opacity-70 hover:opacity-100"
                }`}
              aria-pressed={active === t.key}
            >
              {t.title}
            </button>
          ))}
        </div>

        <div className="relative bg-neutral-900/80 backdrop-blur-xl rounded-3xl shadow-3xl border border-neutral-700 overflow-hidden scale-105">
          <div className="absolute -right-25 z-10 top-5 rotate-45 bg-gradient-to-r from-red-600 to-rose-600 text-white px-28 py-6 shadow-xl select-none text-lg">
            <span className="font-bold">{current.title}</span>
          </div>

          <div className="absolute inset-0 pointer-events-none border-2 border-transparent rounded-3xl [mask:linear-gradient(#000,transparent)]"></div>

          <div className="p-8 md:p-12 grid gap-10 md:grid-cols-2">
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Info className="w-6 h-6 text-red-400" />
                <h2 className="text-2xl font-bold">Nima qiladi?</h2>
              </div>
              <p className="text-neutral-300 leading-relaxed text-lg">
                {current.desc}
              </p>

              <div className="flex items-center gap-3 mt-6">
                <Code2 className="w-6 h-6 text-red-400" />
                <h3 className="font-semibold text-lg">Misol kod</h3>
              </div>
              <pre className="mt-2 bg-neutral-950/80 border border-neutral-700 rounded-2xl p-6 overflow-x-auto text-base">
                <code>{current.example}</code>
              </pre>

              <div className="mt-6">
                <h3 className="font-semibold mb-3 text-lg">
                  Qo‘shimcha manbalar
                </h3>
                <div className="flex flex-wrap gap-3">
                  {current.resources.map((r) => (
                    <a
                      key={r.href}
                      href={r.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/50 bg-red-500/10 hover:bg-red-500/20 transition text-base"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>{r.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <div className="relative rounded-3xl overflow-hidden border-2 border-neutral-700 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 to-rose-600/5 pointer-events-none" />
                <div className="aspect-video">
                  <iframe
                    title={`${current.title} video`}
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${current.videoId}?rel=0&modestbranding=1`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-red-500/40 blur-xl" />
                <div className="absolute -top-4 -right-8 h-24 w-24 rounded-full bg-rose-500/30 blur-2xl" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-2 bg-black/70 px-3 py-1.5 rounded-full text-sm">
                  <Play className="w-4 h-4" /> Video
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer Tip */}
        <p className="text-neutral-400 text-base mt-8">
          Maslahat: maqsadga mos mavzuni tanlab, misol kodni loyihangizga
          moslashtiring.
        </p>
      </div>
    </div>
  );
}
