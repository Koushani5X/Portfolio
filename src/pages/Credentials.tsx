
import './Credentials.css'

type Credential = {
  title: string
  organization: string
  year: string
  type: 'CERTIFICATION' | 'ACHIEVEMENT'
  description?: string
  link?: string
}

// Add verified certificates and achievements here later.
const credentials: Credential[] = []

function Credentials() {
  return (
    <main className="credentials-page min-h-screen px-6 pb-24 pt-36">
      <div className="credentials-watermark" aria-hidden="true">K</div>
      <div className="credentials-stripes" aria-hidden="true" />

      <div className="credentials-content mx-auto max-w-7xl">

        {/* PAGE INTRODUCTION */}

        <section>
          <p className="credentials-eyebrow">
            ACADEMIC BACKGROUND & CREDENTIALS
          </p>

          <h1 className="credentials-title mt-5 max-w-4xl">
            Education, learning and milestones.
          </h1>

          <p className="credentials-copy mt-6 max-w-2xl text-lg">
            An overview of my academic journey and the certifications
            and achievements I gain along the way.
          </p>
        </section>

        {/* ACADEMIC EDUCATION */}

        <section className="credentials-education mt-20 border-t pt-12">

          <p className="credentials-eyebrow">
            ACADEMIC EDUCATION
          </p>

          <h2 className="credentials-title mt-4">
            My educational journey.
          </h2>

          <div className="credentials-timeline mt-10 max-w-5xl">

            {/* BTECH */}

            <article className="education-entry grid gap-4 py-9 md:grid-cols-[200px_1fr]">

              <div>
                <p className="credentials-eyebrow">
                  UNDERGRADUATE
                </p>

                <p className="education-date mt-3 font-mono text-sm">
                  2025 — 2029
                </p>

                <p className="education-status mt-2 text-xs">
                  CURRENTLY PURSUING
                </p>
              </div>

              <div>
                <h3 className="education-degree text-2xl font-bold">
                  Bachelor of Technology
                </h3>

                <p className="education-subtitle mt-2 text-lg">
                  Computer Science & Engineering
                </p>

                <p className="education-institution mt-5 font-medium">
                  B.P. Poddar Institute of Management and Technology
                </p>

                <p className="education-date mt-2 text-sm">
                  Affiliated with MAKAUT
                </p>

                <p className="education-detail mt-4 text-sm">
                  3rd Semester
                </p>
              </div>

            </article>

            {/* CLASS XII */}

            <article className="education-entry grid gap-4 py-9 md:grid-cols-[200px_1fr]">

              <div>
                <p className="credentials-eyebrow">
                  HIGHER SECONDARY
                </p>

                <p className="education-date mt-3 font-mono text-sm">
                  2024
                </p>
              </div>

              <div>
                <h3 className="education-degree text-2xl font-bold">
                  Class XII
                </h3>

                <p className="education-subtitle mt-2 text-lg">
                  Science — PCM with Computer Science
                </p>

                <p className="education-institution mt-5 font-medium">
                  PM SHRI Kendriya Vidyalaya No. 2 Ishapore
                </p>

                <p className="education-date mt-2 text-sm">
                  Central Board of Secondary Education (CBSE)
                </p>
              </div>

            </article>

            {/* CLASS X */}

            <article className="education-entry grid gap-4 py-9 md:grid-cols-[200px_1fr]">

              <div>
                <p className="credentials-eyebrow">
                  SECONDARY
                </p>

                <p className="education-date mt-3 font-mono text-sm">
                  2022
                </p>
              </div>

              <div>
                <h3 className="education-degree text-2xl font-bold">
                  Class X
                </h3>

                <p className="education-institution mt-5 font-medium">
                  PM SHRI Kendriya Vidyalaya No. 2 Ishapore
                </p>

                <p className="education-date mt-2 text-sm">
                  Central Board of Secondary Education (CBSE)
                </p>
              </div>

            </article>

          </div>

        </section>

        {/* CERTIFICATIONS & ACHIEVEMENTS */}

        {credentials.length > 0 && (
          <section className="credentials-certifications mt-20 border-t pt-12">

            <p className="credentials-eyebrow">
              02 / CERTIFICATIONS & ACHIEVEMENTS
            </p>

            <h2 className="credentials-title mt-4">
              Learning and milestones.
            </h2>

            <div className="mt-10 max-w-5xl">

              {credentials.map((item, index) => (
                <article
                  key={`${item.title}-${index}`}
                  className="credential-entry py-7"
                >

                  <p className="credentials-eyebrow">
                    {item.type}
                  </p>

                  <div className="mt-3 flex flex-wrap items-start justify-between gap-3">

                    <div>
                      <h3 className="education-degree text-xl font-bold">
                        {item.title}
                      </h3>

                      <p className="credentials-copy mt-2">
                        {item.organization}
                      </p>

                      {item.description && (
                        <p className="credentials-copy mt-3 text-sm">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <span className="education-date font-mono text-sm">
                      {item.year}
                    </span>

                  </div>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="credential-link mt-4 inline-flex items-center text-sm font-semibold"
                    >
                      View credential ↗
                    </a>
                  )}

                </article>
              ))}

            </div>

          </section>
        )}

      </div>
    </main>
  )
}

export default Credentials
