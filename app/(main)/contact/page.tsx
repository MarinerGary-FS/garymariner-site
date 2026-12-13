import Image from 'next/image'
import { pageMeta } from '@/lib/site-meta'
import { portrait } from '@/lib/vcard'
import { BookingButton } from '@/components/ui/BookingButton'
import { ContactForm } from '@/components/sections/ContactForm'
import s from '@/components/contact/contact.module.css'

export const metadata = pageMeta({
  path: '/contact',
  title: 'Begin a conversation · Gary L. Mariner II',
  description:
    'Tell Gary L. Mariner II what you are trying to build or fix. He reads every note and replies directly.',
})

const expectations = [
  {
    title: 'The real problem',
    description: 'We start with where the work gets stuck: manual steps, disconnected tools, handoffs that drop things, or a plan nobody can execute.',
  },
  {
    title: 'An honest fit',
    description: 'If a system, a process change or a different partner would serve you better, you will hear that plainly.',
  },
  {
    title: 'A clear next step',
    description: 'You leave knowing what should be built, connected or simplified first, and why.',
  },
]

export default function ContactPage() {
  return (
    <div className={s.page}>
      <header className={`${s.frame} ${s.opening}`}>
        <div className={s.openingText}>
          <h1 className={`${s.title} ${s.enter}`}>Start with the problem.</h1>
          <p className={`${s.intro} ${s.enter}`}>
            Bring the friction: the process that keeps breaking, the tools that don&apos;t talk to each other, the plan that
            stalls between the meeting and the work. Gary reads every note himself.
          </p>
        </div>
        <div className={`${s.openingPortrait} ${s.enter}`}>
          <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} priority sizes="(min-width: 900px) 340px, 60vw" />
        </div>
      </header>

      <div className={`${s.frame} ${s.body}`}>
        <div className={`${s.aside} ${s.enter}`}>
          <section className={s.direct} aria-labelledby="direct-title">
            <h2 id="direct-title" className={s.heading}>
              Talk it through.
            </h2>
            <p className={s.copy}>
              Pick a time for a focused call about what you are trying to solve and what is getting in the way.
            </p>
            <BookingButton>Begin a conversation</BookingButton>
          </section>

          <section className={s.expect} aria-labelledby="expect-title">
            <h2 id="expect-title" className={s.label}>
              What to expect
            </h2>
            <ul className={s.expectList}>
              {expectations.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <div className={s.elsewhere}>
            <span>Also available on LinkedIn</span>
            <a
              href="https://www.linkedin.com/in/gary-mariner-ii/"
              target="_blank"
              rel="noopener noreferrer"
              className={s.textLink}
            >
              Connect
            </a>
          </div>
        </div>

        <section className={`${s.writeFirst} ${s.enter}`} aria-labelledby="write-title">
          <h2 id="write-title" className={s.heading}>
            Or write first.
          </h2>
          <p className={s.copy}>
            Describe the situation in a few lines. Gary will reply to your email directly.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  )
}
