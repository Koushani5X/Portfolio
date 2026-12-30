
import './Skills.css'

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Languages used for programming and working with data.',
    skills: [
      { name: 'Python', level: 'Intermediate' },
      { name: 'Java', level: 'Beginner' },
      { name: 'C', level: 'Beginner' },
      { name: 'JavaScript', level: 'Beginner' },
      { name: 'TypeScript', level: 'Beginner' },
      { name: 'SQL', level: 'Intermediate' },
    ],
  },
  {
    title: 'Web Development',
    description: 'Core technologies and tools for web development.',
    skills: [
      { name: 'HTML', level: 'Beginner' },
      { name: 'CSS', level: 'Beginner' },
      { name: 'Node.js', level: 'Beginner' },
    ],
  },
  {
    title: 'Data Science & Libraries',
    description: 'Libraries and environments for data analysis and experimentation.',
    skills: [
      { name: 'NumPy', level: 'Beginner' },
      { name: 'Pandas', level: 'Intermediate' },
      { name: 'Matplotlib', level: 'Intermediate' },
      { name: 'Scikit-learn', level: 'Beginner' },
      { name: 'PyTorch', level: 'Beginner' },
      { name: 'Jupyter Notebook', level: 'Intermediate' },
      { name: 'Google Colab', level: 'Beginner' },
    ],
  },
  {
    title: 'Machine Learning Concepts',
    description: 'Algorithms and fundamental concepts explored through projects.',
    skills: [
      { name: 'Linear Regression', level: 'Beginner' },
      { name: 'Logistic Regression', level: 'Beginner' },
      { name: 'K-Means Clustering', level: 'Beginner' },
      { name: 'Decision Trees', level: 'Beginner' },
      { name: 'Apriori Algorithm', level: 'Beginner' },
      { name: 'Train-Test Splitting', level: 'Beginner' },
      { name: 'Model Evaluation', level: 'Beginner' },
    ],
  },
  {
    title: 'Tools & Databases',
    description: 'Development environments, database systems and productivity tools.',
    skills: [
      { name: 'VS Code', level: 'Beginner' },
      { name: 'GitHub', level: 'Intermediate' },
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'SQLite', level: 'Intermediate' },
      { name: 'Microsoft Excel', level: 'Intermediate' },
      { name: 'Vercel', level: 'Beginner' },
    ],
  },
]

const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Bengali', level: 'Native' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'Turkish', level: 'Beginner' },
]

export default function Skills() {
  return (
    <main className="skills-page min-h-screen px-6 pb-24 pt-32">
      <div className="skills-watermark" aria-hidden="true">K</div>
      <div className="skills-stripes" aria-hidden="true" />

      <div className="skills-content mx-auto max-w-7xl">
        <div className="skills-heading max-w-3xl">
          <p className="skills-eyebrow">
            MY TECHNICAL PROFILE
          </p>

          <h1 className="skills-title mt-5 text-4xl md:text-6xl">
            Tools & Technologies
          </h1>

          <p className="skills-intro mt-6 text-base leading-8">
            A collection of programming languages, technologies, tools and
            concepts I have been learning and exploring through coursework
            and independent projects.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <section
              key={group.title}
              className="skill-card p-6 md:p-8"
            >
              <div className="skill-card-heading">
                <span className="skill-card-number">
                  0{index + 1}
                </span>
                <h2 className="text-xl font-semibold">
                  {group.title}
                </h2>
              </div>

              <p className="skill-description mt-2 text-sm leading-6">
                {group.description}
              </p>

              <div className="mt-7 space-y-4">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-row flex flex-wrap items-center justify-between gap-2 pb-3"
                  >
                    <span className="text-sm font-medium">
                      {skill.name}
                    </span>

                    <span className="skill-level">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="skills-languages mt-20 border-t pt-14">
          <p className="skills-eyebrow">
            BEYOND TECHNOLOGY
          </p>

          <h2 className="skills-title mt-4 text-3xl md:text-5xl">
            Languages
          </h2>

          <p className="skills-intro mt-4 max-w-xl text-sm leading-7">
            Languages I use to communicate and connect with people.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4">
            {languages.map((language, index) => (
              <div
                key={language.name}
                className="language-card p-6"
              >
                <span className="language-number">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-xl font-medium">
                  {language.name}
                </h3>

                <p className="language-level mt-3 text-sm">
                  {language.level}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
