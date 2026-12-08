import type { Metadata } from 'next'
import { BookingButton } from '@/components/ui/BookingButton'
import { ContactForm } from '@/components/sections/ContactForm'
import s from '@/components/contact/contact.module.css'

export const metadata: Metadata = {
  title: 'Explore Alignment — Gary L. Mariner II',
  description:
    'Begin a controlled conversation about AI transformation, systems architecture, operational clarity, and intelligent execution.',
}

const expectations = [
  {
    title: 'Operational clarity',
    description: 'The conversation centers on where manual workload, disconnected tools, unclear workflows, or weak conversion pathways are costing the business.',
  },
  {
    title: 'Strategic fit',
    description: 'The goal is to determine whether AI systems, automation, or digital infrastructure can create meaningful improvement.',
  },
  {
    title: 'Intelligent next step',
    description: 'You leave with clearer diagnosis of the execution gap and a practical path for what should be built, connected, or simplified.',
  },
]

export default function ContactPage() {
  return (
    <div className={s.page}>
      <header className={`${s.frame} ${s.opening}`}>
        <p className={`${s.label} ${s.enter}`}>Controlled invitation</p>
        <h1 className={`${s.title} ${s.enter}`}>Explore alignment.</h1>
        <p className={`${s.intro} ${s.enter}`}>
          Bring the operational friction, digital infrastructure gap, or AI workflow opportunity. We will identify whether the vision needs a system, a conversation, or a clearer execution path.
        </p>
      </header>

      <div className={`${s.frame} ${s.body}`}>
        <div className={`${s.aside} ${s.enter}`}>
          <section className={s.direct} aria-labelledby="direct-title">
            <p className={s.label}>Direct conversation</p>
            <h2 id="direct-title" className={s.heading}>
              Begin with the business problem.
            </h2>
            <p className={s.copy}>
              A focused conversation about what you are trying to solve, what is creating friction, and whether intelligent infrastructure can move the work forward.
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
          <h2 id="write-title" className={s.label}>
            Start with context
          </h2>
          <p className={s.copy}>
            Prefer to write first? Describe the workflow, automation, website, CRM, or operations challenge and I&apos;ll respond directly.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  )
}
