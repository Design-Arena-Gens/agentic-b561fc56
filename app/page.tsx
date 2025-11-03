import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { GlowCard } from "@/components/GlowCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ReadingPlanCard } from "@/components/ReadingPlanCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Footer } from "@/components/Footer";

const features = [
  {
    title: "Созерцательные чтения",
    description:
      "Выверенные планы чтения с медитациями на каждый день, помогающие внимать тихому голосу Писания.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4 6.5A4.5 4.5 0 0 1 8.5 2h7A4.5 4.5 0 0 1 20 6.5V19a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3V6.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M8.5 7H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8.5 11h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: "Визуальные образы",
    description:
      "Мягкие иллюстрации и золотое сияние страницы помогают погрузиться в атмосферу священного рассвета.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M12 4.5c2.761 0 5 2.239 5 5 0 2.061-1.579 4.56-4.736 7.494a0.35 0.35 0 0 1-.528 0C8.579 14.06 7 11.561 7 9.5c0-2.761 2.239-5 5-5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="9.5" r="1.5" fill="currentColor" />
      </svg>
    )
  },
  {
    title: "Сообщество молитвы",
    description:
      "Тихие комнаты общения, совместные утренние молитвы и живые беседы для душевной поддержки.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M7.5 8.5A4.5 4.5 0 1 1 12 13a4.5 4.5 0 0 1-4.5-4.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M4 20.5c.5-3.5 3.11-5.5 6.5-5.5s6 2 6.5 5.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    )
  }
];

const resources = [
  {
    title: "Утренние аудио-молитвы",
    time: "8–10 мин",
    description: "Включайте мягкий голос, ведущий через чтение и молитву по выбранному псалму.",
    accent: "gold"
  },
  {
    title: "Журнал благодарности",
    time: "PDF, 12 страниц",
    description: "Лёгкие шаблоны для заметок, молитвенных тем и ответов на молитвы.",
    accent: "sage"
  },
  {
    title: "Встреча у рассвета",
    time: "Еженедельно",
    description: "Живые встречи в Zoom, совместное чтение и короткое наставление в атмосфере утреннего света.",
    accent: "coral"
  }
];

const plans = [
  {
    title: "Пути мира",
    duration: "14 дней",
    description: "Погружение в евангельские тексты о мире и уповании.",
    focus: "Евангелия"
  },
  {
    title: "Золотые псалмы",
    duration: "21 день",
    description: "Созерцание гимнов Давида с ежедневными аудио-медитациями.",
    focus: "Псалтирь"
  },
  {
    title: "Голоса пророков",
    duration: "30 дней",
    description: "Постепенное чтение пророческих книг с вопросами для размышления.",
    focus: "Пророки"
  }
];

const testimonials = [
  {
    quote:
      "Каждое утро мне кажется, будто я открываю окно в новый день вместе со Словом. Здесь нет спешки, только мир.",
    name: "Анна",
    role: "ведёт группу созерцательного чтения"
  },
  {
    quote:
      "Голоса медитаций мягко направляют сердце, а иллюстрации словно золотой свет, отмечающий Божьи обещания.",
    name: "Илья",
    role: "музыкант и отец двоих детей"
  },
  {
    quote:
      "Сообщество вдохновляет молиться и делиться. Мы встречаемся у рассвета и идём в день с благодарностью.",
    name: "Мария",
    role: "координатор группы поддержки"
  }
];

export default function Home() {
  return (
    <div className="space-y-20 pb-10">
      <Navigation />
      <Hero />

      <section id="resources" className="space-y-12">
        <SectionHeading
          eyebrow="Свет и глубина"
          title="Вдохновляющие практики"
          description="Создано, чтобы утро начиналось с тишины, созерцания и золотого сияния Божьего Слова."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <GlowCard key={feature.title} title={feature.title} description={feature.description} icon={feature.icon} />
          ))}
        </div>
      </section>

      <section id="plans" className="space-y-12">
        <SectionHeading
          eyebrow="Планы чтения"
          title="Выберите свой ритм"
          description="Мягкие планы чтения помогают оставаться в Писании и находить мир каждый рассвет."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <ReadingPlanCard key={plan.title} {...plan} />
          ))}
        </div>
      </section>

      <section id="community" className="space-y-12">
        <SectionHeading
          eyebrow="Ресурсы"
          title="Легкость вдохновения"
          description="Поддерживающие инструменты, чтобы сохранить внутренний свет даже после прочтения." 
        />
        <div className="grid gap-8 md:grid-cols-3">
          {resources.map((resource) => (
            <GlowCard
              key={resource.title}
              title={resource.title}
              description={`${resource.description} (${resource.time}).`}
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M6 5.5h12M6 9.5h12M6 13.5h7M6 17.5h4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              accent={resource.accent}
            />
          ))}
        </div>
      </section>

      <section id="voices" className="space-y-12">
        <SectionHeading
          eyebrow="Голоса рассвета"
          title="Отзывы сообщества"
          description="Люди делятся миром и светом, который они нашли в созерцательном чтении."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </section>

      <section
        id="newsletter"
        className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-gradient-to-br from-white/90 via-gradientStart/90 to-gradientEnd/90 p-10 shadow-card backdrop-blur"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center justify-center rounded-full bg-gold/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-gold/70">
            Еженедельное письмо рассвета
          </span>
          <h3 className="mt-6 font-display text-3xl text-grape">Подпишитесь на лучи надежды</h3>
          <p className="mt-4 text-base leading-8 text-grape/70">
            Каждый понедельник вы получите короткое размышление, иллюстрацию и аудио-молитву, чтобы начать неделю в мире.
          </p>
          <form className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <input
              type="email"
              required
              placeholder="Ваш e-mail"
              className="w-full rounded-full border border-white/80 bg-white/80 px-6 py-3 text-sm text-grape shadow-inner focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-sage px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-sage/90"
            >
              Подписаться
            </button>
          </form>
          <p className="mt-4 text-xs text-grape/50">
            Без спама. Только тихий утренний свет и вдохновение.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
