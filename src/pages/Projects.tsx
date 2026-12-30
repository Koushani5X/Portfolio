
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Database, BrainCircuit } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import './Projects.css'

const projects = [
  {
    number: '01',
    title: 'Hotel Management System',
    category: 'DESKTOP APPLICATION',
    description:
      'A Python-based desktop application designed to simplify hotel operations. It includes guest management, room management, reservation handling, payment records and analytical features in one workspace.',
    features: [
      'Guest directory and room management',
      'Reservation validation and availability checks',
      'Check-in, check-out and payment management',
      'Invoice summaries and analytics dashboard',
      'Room finder and CSV data export',
    ],
    technologies: ['Python', 'PySide6', 'SQLite'],
    icon: Database,
    github: 'https://github.com/Koushani5X/Hotel-Management-System',
  },
  {
    number: '02',
    title: 'Smart Retail Analytics System',
    category: 'DATA ANALYTICS & MACHINE LEARNING',
    description:
      'A retail analytics project that explores transaction data to understand customer behaviour, identify purchasing patterns and discover useful insights through data analysis and machine learning techniques.',
    features: [
      'Analysis of 1,000 retail transactions',
      'Customer segmentation using K-Means clustering',
      'Market Basket Analysis',
      'Exploration of sales and purchasing patterns',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter Notebook'],
    icon: BrainCircuit,
    github: 'https://github.com/Koushani5X/Smart-Retail-Analytics-System',
  },
  {
    number: '03',
    title: 'Student Performance Prediction ML',
    category: 'MACHINE LEARNING',
    description:
      'A machine learning project exploring how factors such as self-study hours, attendance and class participation relate to student academic performance. It includes score prediction and Pass/Fail classification.',
    features: [
      'Student performance data analysis',
      'Final score prediction using Linear Regression',
      'Pass/Fail classification using Logistic Regression',
      'Model evaluation using classification reports and confusion matrix',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter Notebook'],
    icon: Code2,
    github: 'https://github.com/Koushani5X/Student-performance-prediction-ml',
  },
]

function Projects() {
  return (
    <main className="projects-page min-h-screen px-6 pb-24 pt-36">
      <div className="projects-watermark" aria-hidden="true">K</div>
      <div className="projects-stripes" aria-hidden="true" />

      <div className="projects-content mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 max-w-3xl"
        >
          <p className="projects-eyebrow mb-5">
            SELECTED WORK & EXPERIMENTS
          </p>

          <h1 className="projects-title mb-7">
            Projects & <span>Experiments.</span>
          </h1>

          <p className="projects-copy max-w-2xl text-base md:text-lg">
            I believe the best way to learn technology is by building with it.
            These projects represent my exploration of software development,
            data analytics and machine learning through practical applications.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="project-card rounded-2xl border p-7 md:p-10"
              >
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <span className="project-number font-mono text-sm">
                    PROJECT / {project.number}
                  </span>

                  <span className="project-category text-xs tracking-widest">
                    {project.category}
                  </span>
                </div>

                <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
                  <div>
                    <div className="mb-5 flex items-center gap-4">
                      <div className="project-icon rounded-xl border p-3">
                        <ProjectIcon size={25} />
                      </div>

                      <h2 className="project-heading font-[Manrope] text-2xl font-bold tracking-tight md:text-3xl">
                        {project.title}
                      </h2>
                    </div>

                    <p className="projects-copy mb-7">
                      {project.description}
                    </p>

                    <h3 className="project-label mb-4 text-sm font-semibold tracking-wide">
                      KEY FEATURES
                    </h3>

                    <ul className="space-y-3">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="project-feature flex items-start gap-3 text-sm leading-relaxed"
                        >
                          <span className="project-dot mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-8">
                    <div>
                      <h3 className="project-label mb-4 text-sm font-semibold tracking-wide">
                        TECHNOLOGIES
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="project-tech rounded-lg border px-3 py-2 text-xs"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link inline-flex w-fit items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold"
                    >
                      <FaGithub size={17} />
                      View Source Code
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="projects-more mt-20 border-t pt-12">
          <p className="projects-eyebrow mb-4">MORE TO COME</p>

          <h2 className="projects-title mb-5 text-3xl">
            Always learning. Always building.
          </h2>

          <p className="projects-copy max-w-2xl">
            I'm continuously exploring new technologies and working on ideas
            that help me strengthen my technical knowledge and problem-solving
            skills. More projects will be added as they develop.
          </p>
        </div>
      </div>
    </main>
  )
}

export default Projects
