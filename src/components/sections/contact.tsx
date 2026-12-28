import { useSiteData } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { t } from "@/lib/dict";

export function Contact() {
  const { data } = useSiteData();
  const { lang } = useLang();
  const d = t(lang).contact;
  const profile = data.profile;

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden bg-light-card dark:bg-dark-card"
    >
      <div className="aurora-bg absolute inset-0 opacity-30" />
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <h2 className="font-heading mb-4 text-3xl font-bold text-light-text sm:text-4xl md:text-5xl dark:text-dark-text">
            {d.titleA} <span className="gradient-text">{d.titleB}</span>
          </h2>
          <p className="mb-8 max-w-md text-lg text-light-muted dark:text-dark-muted">
            {d.subtitle}
          </p>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-light-muted dark:text-dark-muted">{d.email}</dt>
              <dd className="min-w-0">
                <a
                  href={`mailto:${profile.email}`}
                  className="block truncate font-medium text-primary"
                  title={profile.email}
                >
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-light-muted dark:text-dark-muted">{d.location}</dt>
              <dd className="text-light-text dark:text-dark-text">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-light-muted dark:text-dark-muted">{d.availability}</dt>
              <dd className="text-light-text dark:text-dark-text">{profile.availability}</dd>
            </div>
          </dl>
        </div>

        <div className="glass-card flex min-w-0 flex-col items-center justify-center gap-5 p-8 text-center">
          <p className="text-2xl font-bold text-light-text dark:text-dark-text">{lang === "fa" ? "وب‌سایت یا اپلیکیشن می‌خواهی؟" : "Need a website or an app?"}</p>
          <p className="text-light-muted dark:text-dark-muted">{lang === "fa" ? "ایده‌ات را برایم ایمیل کن." : "Email me your idea and let's build it."}</p>
          <a className="rounded-xl bg-primary px-8 py-3 font-medium text-white transition hover:-translate-y-1" href={`mailto:${profile.email}?subject=Project`}>{lang === "fa" ? "ارسال ایمیل" : "Send an email"}</a>
          <a className="text-primary" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
