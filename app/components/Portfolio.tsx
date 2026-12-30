import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";
import { getApproved } from "../supabase";
import Effects from "./Effects";
import Flag from "./Flag";
import Icon, { type IconName } from "./Icon";
import RecommendationForm from "./RecommendationForm";
import ThemeToggle from "./ThemeToggle";
import { contact, earlyCareer, education, jobs, otherContracts, period, projects, recommendations, skills, stats, strengths, ui, type Lang } from "../content";

const sections = ["skills", "experience", "projects", "contact"] as const;
const external = { target: "_blank", rel: "noopener noreferrer" };
const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Heading({ title, text }: { title: string; text: string }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-[60ch] text-center">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 text-lg text-muted">{text}</p>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-soft px-2 py-0.5 text-[13px] font-medium">{item}</li>
      ))}
    </ul>
  );
}

function ShortJobs({ title, items, lang }: { title: string; items: typeof earlyCareer; lang: Lang }) {
  return (
    <details className="group rounded-2xl border border-line bg-card transition-colors hover:border-ink/30">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
        <span>
          {title} <span className="text-muted">({items.length})</span>
        </span>
        <span aria-hidden className="text-2xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
      </summary>
      <ul className="grid gap-x-10 px-6 pb-4 md:grid-cols-2">
        {items.map((job) => (
          <li key={job.company + job.start} className="border-t border-line py-4">
            <p className="font-medium">{job.company}</p>
            <p>{job.role[lang]}</p>
            {job.note && <p className="text-muted">{job.note[lang]}</p>}
            <p className="mt-1 text-sm text-muted">{period(lang, job.start, job.end)}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

function ContactCard({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="card flex flex-1 items-center gap-4 p-6">
      <Icon name={icon} />
      <div className="relative min-w-0">
        <h3 className="font-medium">{title}</h3>
        <div className="break-words text-muted">{children}</div>
      </div>
    </div>
  );
}

function RecommendationCard({ text, name, detail, linkedin, quote }: { text: string; name: string; detail: string; linkedin: string | null; quote?: boolean }) {
  return (
    <li className="reveal">
      <article className="card flex h-full flex-col p-6">
        {quote ? (
          <blockquote className="mb-6 whitespace-pre-line break-words leading-relaxed text-muted">“{text}”</blockquote>
        ) : (
          <p className="mb-6 leading-relaxed text-muted">{text}</p>
        )}
        <div className="relative mt-auto flex items-center gap-4">
          <div className="min-w-0 flex-1 break-words">
            <h3 className="font-medium">{name}</h3>
            <p className="text-sm text-muted">{detail}</p>
          </div>
          {linkedin && (
            <a href={linkedin} aria-label={`LinkedIn: ${name}`} title={`LinkedIn: ${name}`} className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition duration-200 hover:-translate-y-0.5 hover:border-ink/40" {...external}>
              <Icon name="linkedin" />
            </a>
          )}
        </div>
      </article>
    </li>
  );
}

export default async function Portfolio({ lang }: { lang: Lang }) {
  const received = await getApproved();
  const social: { icon: IconName; label: string; href: string }[] = [
    { icon: "github", label: "GitHub", href: contact.github },
    { icon: "linkedin", label: "LinkedIn", href: contact.linkedin },
    { icon: "youtube", label: "YouTube", href: contact.youtube },
    { icon: "x", label: "X (Twitter)", href: contact.x },
    { icon: "mail", label: ui.email[lang], href: `mailto:${contact.email}` },
  ];

  return (
    <>
      <Effects />
      <a href="#main" className="sr-only z-50 bg-page p-4 font-medium focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {ui.skip[lang]}
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur-md">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 md:py-1.5">
          <a href="#main" className="flex min-h-11 items-center text-lg tracking-tight">Anna Franz</a>
          <nav aria-label={ui.navLabel[lang]} className="order-last flex w-full justify-between gap-x-2 text-[13px] min-[375px]:text-sm sm:gap-x-8 sm:text-[15px] md:order-none md:ml-auto md:w-auto">
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-muted transition-colors hover:text-ink aria-[current]:font-medium aria-[current]:text-ink">{ui[id][lang]}</a>
            ))}
          </nav>
          <div className="-mr-2 flex items-center">
            <Link
              href={lang === "pt" ? "/en" : "/"}
              hrefLang={lang === "pt" ? "en" : "pt-BR"}
              lang={lang === "pt" ? "en" : "pt-BR"}
              aria-label={ui.switchLang[lang]}
              title={ui.switchLang[lang]}
              className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-soft"
            >
              <Flag lang={lang === "pt" ? "en" : "pt"} />
            </Link>
            <ThemeToggle label={ui.theme[lang]} />
          </div>
        </div>
        <div aria-hidden className="progress absolute inset-x-0 -bottom-px h-0.5 bg-ink" />
      </header>

      <main id="main">
        <section className="hero">
          <div className="wrap grid items-center gap-14 pb-16 pt-12 md:min-h-[calc(100svh-4rem)] md:grid-cols-[1.3fr_1fr] md:py-14">
            <div>
              <h1 className="enter text-[2.6rem] leading-[1.08] tracking-tight sm:text-6xl">
                <span className="block">{ui.hello[lang]}</span> Anna Karolina Franz
              </h1>
              <p style={step(1)} className="enter mt-5 text-xl sm:text-2xl">{ui.role[lang]}</p>
              <p style={step(2)} className="enter mt-4 max-w-[54ch] text-lg leading-relaxed text-muted">{ui.intro[lang]}</p>
              <div style={step(3)} className="enter mt-7 flex flex-wrap gap-3">
                <a href={contact.resume} download className="button solid"><Icon name="download" className="size-4" />{ui.resume[lang]}</a>
                <a href="#contact" className="button outlined"><Icon name="send" className="size-4" />{ui.talk[lang]}</a>
                <a href="#projects" className="button outlined">{ui.seeProjects[lang]}</a>
              </div>
              <ul style={step(4)} className="enter mt-6 flex gap-3">
                {social.map((item) => (
                  <li key={item.icon}>
                    <a href={item.href} aria-label={item.label} title={item.label} className="grid size-11 place-items-center rounded-full border border-line bg-card transition duration-200 hover:-translate-y-0.5 hover:border-ink/40" {...(item.icon === "mail" ? {} : external)}>
                      <Icon name={item.icon} />
                    </a>
                  </li>
                ))}
              </ul>
              <dl className="mt-9 grid grid-cols-3 gap-4 sm:gap-8">
                {stats.map((stat, i) => (
                  <div key={stat.label.pt} style={step(5 + i)} className="enter flex flex-col-reverse justify-end">
                    <dt className="text-sm leading-snug text-muted">{stat.label[lang]}</dt>
                    <dd className="text-3xl tracking-tight">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div style={step(2)} className="enter group relative mx-auto aspect-square w-full max-w-[290px] sm:max-w-[360px]">
              <div className="relative size-full overflow-hidden rounded-full border-4 border-card shadow-2xl shadow-black/25">
                <Image src="/anna-karolina-franz.jpg" alt="Anna Karolina Franz" fill preload sizes="360px" className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]" />
              </div>
              <p className="bob absolute -right-2 bottom-3 flex items-center gap-2.5 rounded-xl border border-line bg-card px-4 py-2.5 text-sm shadow-lg shadow-black/10">
                <Icon name="briefcase" className="size-4" />
                {ui.badge[lang]}
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-band py-16 sm:py-24">
          <div className="wrap">
            <Heading title={ui.skills[lang]} text={ui.skillsText[lang]} />
            <ul className="mb-5 grid gap-5 md:grid-cols-3">
              {strengths.map((item) => (
                <li key={item.title.pt} className="reveal">
                  <div className="card h-full p-6">
                    <h3 className="flex items-center gap-3 text-lg font-medium"><Icon name={item.icon} />{item.title[lang]}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{item.text[lang]}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((group) => (
                <li key={group.title.pt} className="reveal">
                  <div className="card h-full p-6">
                    <h3 className="mb-4 flex items-center gap-3 font-medium"><Icon name={group.icon} />{group.title[lang]}</h3>
                    <Chips items={group.items[lang].split(", ")} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="py-16 sm:py-24">
          <div className="wrap max-w-[920px]">
            <Heading title={ui.experience[lang]} text={ui.experienceText[lang]} />
            <ol className="space-y-5">
              {jobs.map((job) => (
                <li key={job.company + job.start} className="reveal">
                  <article className="card p-6 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:gap-8">
                      <div>
                        <h3 className="flex items-center gap-2.5 text-lg font-medium"><Icon name="briefcase" />{job.role[lang]}</h3>
                        <p className="mt-1">{job.company}</p>
                        {job.client && <p className="text-muted">{ui.client[lang]}: {job.client}</p>}
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted sm:flex-col sm:items-end">
                        <p className="flex items-center gap-2"><Icon name="calendar" className="size-4" />{period(lang, job.start, job.end)}</p>
                        {job.place && <p className="flex items-center gap-2"><Icon name="pin" className="size-4" />{job.place[lang]}</p>}
                      </div>
                    </div>
                    <ul className="my-5 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                      {job.highlights.map((h) => <li key={h.pt}>{h[lang]}</li>)}
                    </ul>
                    <Chips items={job.stack} />
                  </article>
                </li>
              ))}
            </ol>
            <div className="mt-5 space-y-5">
              <ShortJobs title={ui.otherContracts[lang]} items={otherContracts} lang={lang} />
              <ShortJobs title={ui.earlyCareer[lang]} items={earlyCareer} lang={lang} />
            </div>
            <h3 className="reveal mb-6 mt-14 text-center text-2xl font-semibold tracking-tight">{ui.education[lang]}</h3>
            <ul className="rounded-2xl border border-line bg-card px-6">
              {education.map((item) => (
                <li key={item.title.pt} className="flex flex-col justify-between gap-x-8 border-line py-4 not-first:border-t sm:flex-row">
                  <p className="font-medium">{item.title[lang]}</p>
                  <p className="text-muted sm:text-right">{item.detail[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="bg-band py-16 sm:py-24">
          <div className="wrap">
            <Heading title={ui.projects[lang]} text={ui.projectsText[lang]} />
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <li key={project.repo} className="reveal">
                  <article className="card group flex h-full flex-col">
                    <div className="relative grid aspect-[16/9] place-items-center overflow-hidden border-b border-line bg-soft">
                      {project.image ? (
                        <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105" />
                      ) : (
                        <Icon name={project.icon ?? "code"} className="size-14 text-muted transition-transform duration-500 motion-safe:group-hover:scale-110" />
                      )}
                    </div>
                    <div className="relative flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-medium">{project.title[lang]}</h3>
                      <p className="mb-4 mt-2 leading-relaxed text-muted">{project.text[lang]}</p>
                      <Chips items={project.stack.split(", ")} />
                      <p className="mt-auto flex flex-wrap gap-2 pt-6">
                        <a className="button outlined px-4" href={`${contact.github}/${project.repo}`} aria-label={`${ui.code[lang]}: ${project.title[lang]}`} {...external}><Icon name="github" className="size-4" />{ui.code[lang]}</a>
                        {project.demo && <a className="button solid px-4" href={project.demo} aria-label={`${ui.demo[lang]}: ${project.title[lang]}`} {...external}><Icon name="external" className="size-4" />{ui.demo[lang]}</a>}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center">
              <a href={`${contact.github}?tab=repositories`} className="button outlined" {...external}><Icon name="github" className="size-4" />{ui.moreCode[lang]}</a>
            </p>
          </div>
        </section>

        <section id="recommendations" className="py-16 sm:py-24">
          <div className="wrap">
            <Heading title={ui.recommendations[lang]} text={received.length ? ui.recommendationsMixed[lang] : ui.recommendationsText[lang]} />
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((item) => (
                <RecommendationCard key={item.linkedin} text={item.summary[lang]} name={item.name} detail={`${item.relation[lang]}, ${item.year}`} linkedin={item.linkedin} />
              ))}
              {received.map((item) => (
                <RecommendationCard key={item.id} text={item.message} name={item.name} detail={`${item.relation}, ${item.created_at.slice(0, 4)}`} linkedin={item.linkedin} quote />
              ))}
            </ul>
            <p className="mt-8 text-center">
              <a href={`${contact.linkedin}/details/recommendations/`} className="button outlined" {...external}><Icon name="linkedin" className="size-4" />{ui.readOnLinkedin[lang]}</a>
            </p>
            <div className="mx-auto mt-14 max-w-[856px] rounded-2xl border border-line bg-card p-6 sm:p-8">
              <h3 className="text-xl font-medium tracking-tight">{ui.writeTitle[lang]}</h3>
              <p className="mb-6 mt-1 text-muted">{ui.writeText[lang]}</p>
              <RecommendationForm lang={lang} />
            </div>
          </div>
        </section>

        <section id="contact" className="bg-band py-16 sm:py-24">
          <div className="wrap max-w-[920px]">
            <Heading title={ui.contactTitle[lang]} text={ui.contactText[lang]} />
            <div className="grid gap-5 md:grid-cols-2 md:gap-8">
              <div className="flex flex-col gap-5">
                <ContactCard icon="mail" title={ui.email[lang]}>
                  <a className="hover:text-ink hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a>
                </ContactCard>
                <ContactCard icon="phone" title={ui.phone[lang]}>
                  <a className="hover:text-ink hover:underline" href={contact.whatsapp} {...external}>{contact.phone}</a>
                </ContactCard>
                <ContactCard icon="pin" title={ui.place[lang]}>{ui.location[lang]}</ContactCard>
              </div>
              <div className="rounded-2xl border border-line bg-card p-6">
                <h3 className="mb-5 text-lg font-medium">{ui.formTitle[lang]}</h3>
                <ContactForm lang={lang} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-band py-10 text-center">
        <div className="wrap">
          <p className="text-lg">Anna Karolina Franz</p>
          <p className="mt-1 text-muted">{ui.role[lang]}</p>
          <p className="mt-4 text-sm text-muted">© {new Date().getFullYear()} Anna Karolina Franz</p>
        </div>
      </footer>
    </>
  );
}
