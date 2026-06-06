import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/hero-bg.jpg";
import projBridge from "@/assets/project-bridge.jpg";
import projSolar from "@/assets/project-solar.jpg";
import projCorridor from "@/assets/project-corridor.jpg";
import ins1 from "@/assets/insight-1.jpg";
import ins2 from "@/assets/insight-2.jpg";
import ins3 from "@/assets/insight-3.jpg";
import ins4 from "@/assets/insight-4.jpg";
import heroVideo from "@/assets/zamr.mp4";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZAMR Engineering Infrastructure for the Future" },
      { name: "description", content: "Sydney-based civil engineering consultancy delivering precision-led infrastructure solutions across NSW and beyond." },
      { property: "og:title", content: "ZAMR Engineering" },
      { property: "og:description", content: "Engineering Infrastructure for the Future." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" },
    ],
  }),
  component: Index,
});

const nav = ["About", "Services", "Projects", "Case Studies", "Industries", "Insights", "Careers"];

const services = [
  { n: "01", t: "Civil Engineering", d: "Precision-engineered civil solutions across hydraulic systems, structural frameworks, and geotechnical analysis for complex urban and regional infrastructure projects.", tags: ["STRUCTURAL", "Hydraulic", "GEOTECHNICAL"] },
  { n: "02", t: "Project Verification", d: "Independent technical assurance compliance review, quality auditing, and risk mitigation across the full infrastructure project lifecycle from design through to delivery.", tags: ["STRUCTURAL", "Hydraulic", "GEOTECHNICAL"] },
  { n: "03", t: "Road Infrastructure", d: "Advanced pavement engineering, geometric road design, and integrated traffic systems for future-ready transport networks across New South Wales and beyond.", tags: ["STRUCTURAL", "Hydraulic", "GEOTECHNICAL"] },
  { n: "04", t: "Renewable Energy Infrastructure", d: "Engineering the clean energy transition solar farm civil works, wind turbine foundations, and hybrid energy infrastructure at utility scale.", tags: ["STRUCTURAL", "Hydraulic", "GEOTECHNICAL"] },
  { n: "05", t: "TfNSW Compliance", d: "Specialist advisory and compliance consulting precisely aligned with Transport for NSW regulatory standards, technical specifications, and certification frameworks.", tags: ["STRUCTURAL", "Hydraulic", "GEOTECHNICAL"] },
];
const insights = [
  { img: ins1, tag: "Infrastructure", read: "4 min read", t: "The Future of Smart Road Design in Greater Sydney", d: "12 May 2024" },
  { img: ins2, tag: "Sustainability", read: "6 min read", t: "Renewable Energy Integration in Civil Infrastructure Projects", d: "10 May 2024" },
  { img: ins3, tag: "Compliance", read: "5 min read", t: "Navigating TfNSW Standards: A Comprehensive Guide for 2024", d: "08 May 2024" },
  { img: ins4, tag: "Engineering", read: "5 min read", t: "Pavement Rehabilitation Strategies for High-Traffic NSW Corridors", d: "05 May 2024" },
];

// SectionLabel: tracking labels — bumped from text-xs to text-sm, darkened label color
function SectionLabel({ n, t }: { n: string; t: string }) {
  return (
    <div className="flex items-center gap-4 text-sm tracking-[0.25em] text-ink font-semibold">
      <span>{n}</span>
      <span className="h-px w-10 bg-ink/40" />
      <span>{t}</span>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HERO */}
   <header className="relative min-h-[88vh] overflow-hidden text-white">
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
    src={heroVideo}
  />
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(8,10,40,0.6)_100%)]" />
        {/* Nav: bumped nav links from text-xs to text-sm, contact button text-sm */}
        <nav className="relative z-10 flex items-center justify-between px-8 lg:px-16 py-6">
          
  <div className="flex flex-col items-start">
  <div className="flex gap-1">
    {["Z","A","M","R"].map((letter) => (
      <div
        key={letter}
        className="w-9 h-12 bg-[#2a3a8c] flex items-center justify-center text-xl font-bold tracking-wider"
        style={{
          color: "white",
          WebkitTextStroke: letter === "M" ? "1px #ff4444" : "1px #7eb8f7",
        }}
      >
        {letter}
      </div>
    ))}
  </div>
  <div className="text-red-600 text-sm tracking-[0.4em] mt-1">ENGINEERING</div>
</div>




          <ul className="hidden md:flex gap-8 text-sm tracking-[0.2em] font-medium">
            {nav.map(n => <li key={n} className="hover:text-white/70 cursor-pointer">{n.toUpperCase()}</li>)}
          </ul>
          <button className="border border-white px-6 py-2.5 text-sm tracking-[0.25em] font-medium hover:bg-white hover:text-brand-deep transition">CONTACT</button>
        </nav>

        {/* Hero headline: bumped text sizes ~25% */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28 pb-32">
          <p className="text-sm tracking-[0.35em] text-white/80 mb-8">SYDNEY · NSW · AUSTRALIA</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[6.5rem] font-bold leading-[1.05] max-w-5xl">
            Engineering Infrastructure<br />for the Future
          </h1>
        </div>
      </header>

      {/* ABOUT */}
      <section className="px-8 lg:px-36 py-24 lg:py-32 bg-paper">
        <div className="grid lg:grid-cols-12 gap-12 max-w-full mx-auto">
          <div className="lg:col-span-4">
            <SectionLabel n="01" t="ABOUT US" />
            {/* h2: bumped from text-4xl/5xl to text-5xl/6xl */}
            <h2 className="mt-8 text-5xl lg:text-6xl font-bold text-ink leading-[1.1]">
              Built on<br />Precision<br />& Reliability
            </h2>
          </div>
          {/* Body copy: bumped from text-sm (implied) to text-base, darkened from ink-soft to ink */}
          <div className="lg:col-span-8 space-y-5  text-xl text-ink leading-relaxed">
            <p>ZAMR Engineering is a Sydney-based civil engineering consultancy delivering precision-led infrastructure solutions across New South Wales and beyond. Founded on a commitment to technical excellence, we partner with government bodies, developers, and industry leaders to engineer infrastructure that endures.</p>
            <p>Our approach integrates rigorous engineering methodology with forward-looking design thinking producing outcomes that are structurally sound, environmentally considered, and technically innovative. Every project is an opportunity to advance what infrastructure can achieve.</p>
            <div className="border-t border-border mt-12 pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[{n:"150",s:"+",l:"PROJECTS DELIVERED"},{n:"12",s:"+",l:"YEARS OF EXPERIENCE"},{n:"98",s:"%",l:"COMPLIANCE RATE"}].map(s => (
                <div key={s.l}>
                  <div className="font-display text-5xl lg:text-6xl font-bold text-brand">
                    {s.n}<span className="text-3xl align-top ml-1">{s.s}</span>
                  </div>
                  {/* Stat labels: bumped from text-[10px] to text-xs, darkened */}
                  <div className="mt-3 text-xs tracking-[0.25em] text-ink font-semibold">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
     <section className="px-8 lg:px-36 py-24 bg-background">
  <div className="max-w-full mx-auto">
    <SectionLabel n="02" t="SERVICES" />
    <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-ink">What We Engineer</h2>
    <div className="mt-14 border-t border-border">
      {services.map(s => (
        <div
          key={s.n}
          className="grid grid-cols-12 gap-6 py-12 border-b border-border items-center relative group
            transition-all duration-300
            before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5
            before:bg-red-600 before:scale-y-0 before:origin-top
            hover:before:scale-y-100
            hover:bg-paper before:transition-transform before:duration-300
            hover:pl-4"
        >
          <div className="col-span-1 text-lg text-ink font-medium pt-1 pl-6">{s.n}</div>
          <div className="col-span-11 md:col-span-3 text-3xl font-bold text-ink">{s.t}</div>
          <div className="col-span-12 md:col-span-5 text-lg text-ink leading-relaxed">{s.d}</div>
          <div className="col-span-12 md:col-span-3 flex flex-wrap gap-2 items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {s.tags.map(tag => (
              <span
                key={tag}
                className="text-brand border border-brand px-4 py-2 text-sm tracking-[0.2em] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
    <a className="inline-flex items-center gap-2 mt-10 text-md tracking-[0.25em] text-brand font-bold cursor-pointer">
      REQUEST A CONSULTATION <span>→</span>
    </a>
  </div>
</section>

      {/* PROJECTS */}
      <section className="px-8 lg:px-36 py-24 bg-paper">
        <div className="max-w-full mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <SectionLabel n="03" t="PROJECTS" />
              <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-ink">Featured Work</h2>
            </div>
            {/* All projects link: bumped from text-xs to text-sm */}
            <a className="text-md tracking-[0.25em] text-brand font-bold cursor-pointer hidden md:inline">ALL PROJECTS →</a>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <ProjectCard n="01" t="Metropolitan Bridge Rehabilitation" img={projBridge} tall />
            <div className="grid grid-rows-2 gap-6">
              <ProjectCard n="02" t="Hunter Valley Renewable Energy Hub" img={projSolar} />
              <ProjectCard n="03" t="Western Sydney Infrastructure Corridor" img={projCorridor} />
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="px-8 lg:px-36 py-24 bg-background border-t border-border">
        <div className="max-w-full mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <SectionLabel n="04" t="INSIGHTS" />
              <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-ink">Engineering Perspectives</h2>
            </div>
            <a className="text-md tracking-[0.25em] text-brand font-bold cursor-pointer hidden md:inline">ALL INSIGHTS →</a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {insights.map(i => (
              <article key={i.t} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden bg-paper">
                  <img src={i.img} alt={i.t} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                {/* Insight meta: bumped from text-[10px] to text-xs, darkened */}
                <div className="flex items-center gap-3 mt-4 text-sm tracking-[0.2em] font-semibold">
                  <span className="text-brand">{i.tag.toUpperCase()}</span>
                  <span className="h-px w-6 bg-border" />
                  <span className="text-ink">{i.read.toUpperCase()}</span>
                </div>
                {/* Insight title: bumped from text-sm to text-base */}
                <h3 className="mt-3 text-xl  font-bold text-ink leading-snug">{i.t}</h3>
                {/* Insight date/read: bumped from text-[10px] to text-xs, darkened */}
                <div className="flex justify-between mt-4 text-xs tracking-[0.2em] text-ink font-medium">
                  <span>{i.d.toUpperCase()}</span>
                  <span className="text-brand">READ →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-8 lg:px-36 py-24 bg-paper">
        <div className="max-w-full mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <SectionLabel n="05" t="CONTACT" />
            <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-ink leading-[1.1]">Let's Build Something Exceptional.</h2>
            {/* Contact info: bumped from text-sm to text-base, value text darkened */}
            <div className="mt-10 space-y-3 text-base">
              <p><span className="text-brand text-lg font-semibold">Company Name:</span> <span className="text-ink text-lg">ZAMR Engineering Pty Ltd</span></p>
              <p><span className="text-brand text-lg font-semibold">Address 1:</span> <span className="text-ink text-lg">50 Smith Street Wentworthville NSW, 2145</span></p>
              <p><span className="text-brand text-lg font-semibold">Address 2:</span> <span className="text-ink text-lg">4 Parramatta Square, 153 Macquarie St, Parramatta, NSW 2150</span></p>
              <p><span className="text-brand text-lg font-semibold">Email:</span> <span className="text-ink text-lg">admin@zamrengineering.com.au</span></p>
              <p><span className="text-brand text-lg font-semibold">Email:</span> <span className="text-ink text-lg">khalid@zamrengineering.com.au</span></p>
            </div>
         <div className="flex gap-4 mt-6">
  {/* Instagram */}
  <a href="#" className="w-10 h-10  flex items-center justify-center text-brand hover:border-brand transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  </a>
  {/* LinkedIn */}
  <a href="#" className="w-10 h-10  flex items-center justify-center text-brand hover:border-brand transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7.5 0h3.8v2.15h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V24h-4v-8.6c0-2.05-.04-4.68-2.85-4.68-2.86 0-3.3 2.23-3.3 4.53V24H8V8.5z"/>
    </svg>
  </a>
  {/* Globe / Website */}
  <a href="#" className="w-10 h-10 flex items-center justify-center text-brand hover:border-brand transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  </a>
  {/* Email */}
  <a href="#" className="w-10 h-10  flex items-center justify-center text-brand hover:border-brand transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m2 7 10 7 10-7"/>
    </svg>
  </a>
</div>
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <Field label="NAME" />
              <Field label="EMAIL" />
            </div>
            <Field label="SUBJECT" />
            <Field label="MESSAGE" textarea />
            {/* Submit button: bumped from text-xs to text-sm */}
            <button type="button" className="w-full bg-brand text-white py-4 text-sm tracking-[0.3em] font-medium hover:bg-brand-deep transition">SUBMIT ENQUIRY</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-footer text-white px-8 lg:px-36 py-16">
        <div className="max-w-full mx-auto grid md:grid-cols-4 gap-10">




  <div className="flex flex-col items-start">
  <div className="flex gap-1">
    {["Z","A","M","R"].map((letter) => (
      <div
        key={letter}
        className="w-13 h-18 bg-[#2a3a8c] flex items-center justify-center text-4xl font-medium tracking-wider"
        style={{
          color: "white",
          WebkitTextStroke: letter === "M" ? "1px #ff4444" : "1px #7eb8f7",
        }}
      >
        {letter}
      </div>
    ))}
  </div>
  <div className="text-red-600 text-xl tracking-[0.4em] mt-1">ENGINEERING</div>
</div>




          
          <FooterCol title="Quick Links" items={["About","Projects","Case Studies","Insights","Careers","Contact"]} />
          <FooterCol title="Services" items={["Planning & Design","Project Management","Project Verification","Building Services","Other Services"]} />
          <div>
            {/* Footer column title: bumped from text-sm to text-base */}
            <h4 className="text-base font-semibold mb-5">Contact Info</h4>
            {/* Footer contact items: bumped from text-xs to text-sm, darkened */}
            <ul className="space-y-3 text-sm text-white/90">
              <li>📍 Sydney, New South Wales Australia</li>
              <li>✉ info@zamreng.com.au</li>
              <li>📞 +61 2 3456 7890</li>
            </ul>
          </div>
        </div>
        <div className="max-w-full mx-auto mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between text-sm text-white/70">
          <p>© 2024 ZAMR Engineering. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ n, t, img, tall }: { n: string; t: string; img: string; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden group cursor-pointer ${tall ? "h-full min-h-[520px]" : ""}`}>
      <img src={img} alt={t} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="relative p-6 flex flex-col justify-between h-full min-h-[240px]">
        {/* Project number: bumped from text-4xl to text-5xl */}
        <div className="text-white font-display text-5xl font-bold">{n}</div>
        {/* Project title: bumped from text-lg to text-xl */}
        <div className="text-white text-2xl font-semibold max-w-[80%]">{t}</div>
      </div>
    </div>
  );
}

function Field({ label, textarea }: { label: string; textarea?: boolean }) {
  return (
    <div>
      {/* Field label: bumped from text-[10px] to text-xs, darkened */}
      <label className="text-xs tracking-[0.3em] text-ink font-semibold">{label}</label>
      {textarea ? (
        <textarea rows={4} className="w-full border-b border-border bg-transparent pt-2 pb-2 outline-none focus:border-brand text-base" />
      ) : (
        <input className="w-full border-b border-border bg-transparent pt-2 pb-2 outline-none focus:border-brand text-base" />
      )}
    </div>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      {/* Footer col title: bumped from text-sm to text-base */}
      <h4 className="text-base font-semibold mb-5">{title}</h4>
      {/* Footer items: bumped from text-xs to text-sm, darkened */}
      <ul className="space-y-3 text-sm text-white/90">
        {items.map(i => <li key={i} className="hover:text-white cursor-pointer">{i}</li>)}
      </ul>
    </div>
  );
}