
import Image from "next/image";

import {
  ArrowRight,
  ShieldCheck,
  Code2,
  Menu,
  LockKeyhole,
  Globe,
  Terminal,
  Fingerprint,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Cyber Security",
    description:
      "Protect your digital assets with proactive security testing, vulnerability assessments and expert security solutions.",
    tags: ["Penetration Testing", "Security Audit", "Vulnerability Assessment"],
    link: "Explore Security",
  },
  {
    icon: Code2,
    number: "02",
    title: "Website & Software Development",
    description:
      "Build powerful digital experiences with modern websites, custom software and scalable web applications.",
    tags: ["Web Development", "Custom Software", "UI/UX Design"],
    link: "Explore Development",
  },
];

const reasons = [
  {
    icon: LockKeyhole,
    title: "Security First",
    description:
      "We put digital safety and secure practices at the center of every solution.",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    description:
      "We use modern technologies to build reliable and scalable digital products.",
  },
  {
    icon: Fingerprint,
    title: "Tailored Solutions",
    description:
      "Every business is different. Our solutions are designed around your goals.",
  },
  {
    icon: Globe,
    title: "Long-Term Support",
    description:
      "We focus on building lasting relationships through dependable support.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070B14] text-white">
      {/* Navbar */}
      <header className="relative z-20 border-b border-white/[0.07]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo/logos.png"
              alt="Mendsec Innovations Logo"
              width={60}
              height={60}
              priority
              className="h-12 w-12 object-contain"
            />

            <div>
              <p className="text-lg font-bold tracking-[0.12em]">
                MENDSEC
              </p>
              <p className="text-[9px] tracking-[0.22em] text-slate-400">
                INNOVATIONS PRIVATE LIMITED
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#home" className="transition hover:text-blue-400">Home</a>
            <a href="#about" className="transition hover:text-blue-400">About</a>
            <a href="#services" className="transition hover:text-blue-400">Services</a>
            <a href="#why-us" className="transition hover:text-blue-400">Why Mendsec</a>
            <a href="#contact" className="transition hover:text-blue-400">Contact</a>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500 sm:flex"
          >
            Get in Touch <ArrowRight size={16} />
          </a>

          <button aria-label="Open menu" className="text-white md:hidden">
            <Menu size={25} />
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="hero-grid relative flex min-h-[680px] items-center"
      >
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-purple-600/20 blur-[130px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs font-medium tracking-wider text-blue-300">
              <Sparkles size={14} />
              MENDSEC INNOVATIONS PRIVATE LIMITED
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px]">
              Securing Your{" "}
              <span className="gradient-text">Digital World.</span>
              <br />
              Building Your{" "}
              <span className="gradient-text">Digital Future.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              We help businesses strengthen their cyber security and create
              modern digital solutions. From security assessments to custom
              websites and software, our services are designed around your goals.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-4 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Request a Consultation
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#services"
                className="flex items-center gap-2 rounded-lg border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/5"
              >
                Explore Our Services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-400" />
                Security-focused
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-400" />
                Modern solutions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-400" />
                Business-driven
              </span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
            <div className="absolute h-[390px] w-[390px] rounded-full border border-blue-400/10" />
            <div className="absolute h-[310px] w-[310px] rounded-full border border-purple-400/15" />
            <div className="absolute h-[230px] w-[230px] rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative w-full rounded-3xl border border-white/10 bg-[#101827]/90 p-7 shadow-2xl shadow-blue-900/20 backdrop-blur-xl sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs tracking-widest text-slate-500">
                  MENDSEC / DIGITAL DEFENSE
                </span>
              </div>

              <div className="py-10 text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-[30px] border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-lg shadow-blue-500/10">
                  <ShieldCheck
                    size={65}
                    strokeWidth={1.3}
                    className="text-blue-300"
                  />
                </div>
                <h2 className="mt-7 text-2xl font-bold">
                  Digital Protection
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Secure. Build. Innovate.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <LockKeyhole className="mb-3 text-blue-400" size={22} />
                  <p className="text-sm font-semibold">Cyber Security</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Protect your assets
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <Terminal className="mb-3 text-purple-400" size={22} />
                  <p className="text-sm font-semibold">Development</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Build your future
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Technology powered by innovation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="relative border-t border-white/[0.06] bg-[#0A101D] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              What We Do
            </p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Two Pillars. <span className="gradient-text">One Vision.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              We bring security and technology together to help your business
              move forward with confidence.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="service-card rounded-2xl border border-white/10 bg-[#101827] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                      <Icon size={29} />
                    </div>
                    <span className="text-sm text-slate-600">
                      {service.number} / 02
                    </span>
                  </div>

                  <h3 className="mt-8 text-2xl font-bold">{service.title}</h3>
                  <p className="mt-4 min-h-20 leading-7 text-slate-400">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
                  >
                    {service.link} <ChevronRight size={17} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              About Mendsec
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Technology with a purpose.{" "}
              <span className="gradient-text">Security with trust.</span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-400">
              Mendsec Innovations Private Limited brings together cyber
              security expertise and modern digital development. We aim to help
              organizations protect what matters while creating technology
              that supports their growth.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-400 hover:text-blue-300"
            >
              Let&apos;s work together <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* Why Mendsec */}
      <section
        id="why-us"
        className="border-y border-white/[0.06] bg-[#0A101D] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Why Choose Us
            </p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Built around your{" "}
              <span className="gradient-text">business goals.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-white/10 bg-[#101827] p-7 transition hover:border-blue-400/40"
                >
                  <Icon size={29} className="text-blue-400" />
                  <h3 className="mt-6 text-lg font-bold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 py-24 lg:px-10">
        <div className="cta-glow mx-auto max-w-7xl rounded-3xl border border-blue-400/20 px-7 py-16 text-center sm:px-14">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            Let&apos;s Get Started
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold sm:text-5xl">
            Ready to secure and build your digital future?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Tell us about your goals. Let&apos;s explore how Mendsec can help
            your business.
          </p>
          <a
            href="mailto:info@mendsec.com"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
          >
            Start a Conversation <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050810] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <Image
              src="/logo/logo.png"
              alt="Mendsec Innovations Logo"
              width={50}
              height={50}
              className="h-10 w-10 object-contain"
            />

            <div>
              <p className="font-bold tracking-widest">MENDSEC</p>
              <p className="mt-1 text-xs text-slate-500">
                INNOVATIONS PRIVATE LIMITED
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Mendsec Innovations Private Limited.
            All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
