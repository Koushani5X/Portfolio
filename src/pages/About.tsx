
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './About.css'

function About() {
  return (
    <main className="about-page min-h-screen px-6 pb-24 pt-36">
      <div className="about-decoration about-watermark" aria-hidden="true">K</div>
      <div className="about-decoration about-stripes" aria-hidden="true" />
      
      <article className="about-content mx-auto max-w-5xl">
        <h1 className="about-title mt-8 max-w-3xl font-[Manrope] text-3xl sm:text-4xl">
          A Little About <span>Me</span>
        </h1>

        <div className="about-introduction mt-12 max-w-3xl space-y-7 text-base sm:text-lg">
          <p>
            I'm Koushani Halder, a Computer Science and Engineering
            undergraduate at B.P. Poddar Institute of Management and
            Technology, affiliated with MAKAUT. I'm someone who enjoys
            learning, exploring new ideas and understanding the world
            from different perspectives.
          </p>

          <p>
            My interest in technology goes beyond simply writing code.
            I enjoy understanding how things work, exploring different
            approaches and turning ideas into practical applications.
            Through independent projects, I've explored Python
            application development, database systems, data analytics
            and machine learning. Each project has been an opportunity
            to experiment, learn something new and improve my
            problem-solving abilities.
          </p>

          <p>
            Outside academics and technology, I enjoy music, photography,
            travelling and exploring new places. I also have a creative
            side, which I express through painting and other creative
            activities. In my free time, I enjoy watching movies and
            playing e-sports. These interests give me different ways
            to experience, observe and appreciate things beyond my
            usual technical environment.
          </p>

          <p>
            I would describe myself as curious, observant, creative
            and persistent. I'm naturally interested in understanding
            details and figuring things out independently. I like
            exploring different possibilities before settling on an
            approach, and I believe that patience and consistency
            matter just as much as the final outcome.
          </p>

          <p>
            Whether I'm learning a new technical concept, working
            through a project or exploring something creative, I
            enjoy the process of experimentation and gradual
            improvement. I value learning through experience and
            understanding the reasoning behind what I do, rather
            than focusing only on the result.
          </p>

          <p>
            At this stage, I'm focused on strengthening my foundation
            in computer science and software development, building
            more meaningful projects and gaining practical experience.
            I also want to continue exploring data analytics and
            machine learning while preparing for opportunities
            in the software development industry.
          </p>

          <p>
            For me, growth comes from staying curious, being willing
            to explore the unfamiliar and approaching challenges
            with an open mind. I'm still discovering, learning and
            shaping the direction I want to take, and I see that
            process as an important part of my journey.
          </p>
        </div>

        <section className="about-philosophy mt-24 border-t pt-16">
          <p className="eyebrow">A PERSONAL PHILOSOPHY</p>

          <h2 className="section-heading mt-5 max-w-3xl">
            Curiosity is where it begins. Growth is where it leads.
          </h2>

          <p className="body-copy mt-7 max-w-3xl text-lg">
            I'm drawn to the process of turning curiosity into understanding,
            and understanding into something meaningful. I like looking
            beyond the obvious, questioning what could be better, exploring
            different approaches and finding ways to turn ideas into
            practical solutions. And for me, building something is never
            the end of the process — there is always something more to
            learn, refine and discover.
          </p>

          <div className="about-principles mt-12 max-w-3xl space-y-5">
            {[
              'Look beyond the obvious.',
              'Question what exists.',
              'Explore what is possible.',
              'Build with intention.',
              'Refine. Learn. Evolve.',
            ].map((line, index) => (
              <p
                key={line}
                className={`about-principle font-[Manrope] text-xl font-semibold sm:text-2xl ${
                  index === 4 ? 'is-highlighted' : ''
                }`}
              >
                <span className="about-number mr-5 font-mono text-sm">
                  0{index + 1}
                </span>
                {line}
              </p>
            ))}
          </div>
        </section>

        <div className="mt-14">
          <Link
            to="/projects"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="about-project-link inline-flex items-center gap-2 font-semibold transition-all"
          >
            Explore my projects
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </article>
    </main>
  )
}

export default About
