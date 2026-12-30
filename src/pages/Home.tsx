import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Mail,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import './Home.css'

const projects = [
  {
    number: '01',
    type: 'DESKTOP APPLICATION',
    name: 'Hotel Management System',
    description:
      'A desktop application covering hotel operations, guest records, room management, reservation validation, payments and analytics.',
    stack: 'Python / PySide6 / SQLite',
    link: 'https://github.com/Koushani5X/Hotel-Management-System',
  },
  {
    number: '02',
    type: 'DATA ANALYTICS & MACHINE LEARNING',
    name: 'Smart Retail Analytics System',
    description:
      'An independent project exploring retail transactions, customer segmentation using K-Means and Market Basket Analysis.',
    stack: 'Python / Pandas / NumPy / Scikit-learn',
    link: 'https://github.com/Koushani5X/Smart-Retail-Analytics-System',
  },
  {
    number: '03',
    type: 'MACHINE LEARNING',
    name: 'Student Performance Prediction ML',
    description:
      'A machine learning project exploring academic performance through score prediction and Pass/Fail classification.',
    stack: 'Python / Pandas / NumPy / Scikit-learn',
    link: 'https://github.com/Koushani5X/Student-performance-prediction-ml',
  },
]

const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Web & Development',
    items: ['HTML', 'CSS', 'Node.js'],
  },
  {
    title: 'Data Science & Libraries',
    items: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'PyTorch',
      'Jupyter Notebook',
      'Google Colab',
    ],
  },
  {
    title: 'Machine Learning Concepts',
    items: [
      'Linear Regression',
      'Logistic Regression',
      'K-Means Clustering',
      'Decision Trees',
      'Apriori Algorithm',
      'Train-Test Splitting',
      'Model Evaluation',
    ],
  },
  {
    title: 'Tools & Databases',
    items: [
      'GitHub',
      'VS Code',
      'MySQL',
      'SQLite',
      'Jupyter Notebook',
      'Google Colab',
      'Microsoft Excel',
      'Vercel',
    ],
  },
]

const languages = ['English', 'Bengali', 'Hindi', 'Turkish']

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
}

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number?: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="home-section-heading">
      <div>
        <p className="home-eyebrow">
          {number ? `${number} / ` : ''}
          {eyebrow}
        </p>
        <h2>{title}<span>.</span></h2>
      </div>
      {description && <p className="home-section-description">{description}</p>}
    </div>
  )
}

function Home() {
  return (
    <main className="home-page">
      {/* Shared botanical page decorations */}
      <div className="home-decorations" aria-hidden="true">
        <div className="home-watermark">K</div>
        <div className="home-stripes home-stripes-top" />
        <div className="home-stripes home-stripes-bottom" />
      </div>

      {/* HERO */}
      <section className="home-hero">
        <div className="home-container home-hero-grid">
          <motion.div
            className="home-introduction"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.p variants={reveal} className="home-eyebrow home-role">
              <span className="home-status-dot" />
              Computer Science & Engineering · Undergraduate
            </motion.p>

            <motion.h1 variants={reveal}>
              Hello,
              <br />
              I'm <span>Koushani</span>.
            </motion.h1>

            <motion.div variants={reveal} className="home-hero-caption">
              <span />
              SOFTWARE · DATA · TECHNOLOGY
            </motion.div>

            <motion.p variants={reveal} className="home-intro-copy">
              I'm interested in software development, data analytics and machine learning. I enjoy exploring how technology works, experimenting with new ideas and turning what I learn into practical applications.

              {'\n\n'}

              Through independent projects, I've been exploring Python application development, database systems and machine learning algorithms. I'm continuously strengthening my technical foundation while discovering better ways to approach and solve problems.
            </motion.p>

            <motion.div variants={reveal} className="home-actions">
              <Link to="/projects" className="home-primary-button">
                Explore my work <ArrowUpRight size={18} />
              </Link>

              <a
                href="/Koushani-Halder-Resume.pdf"
                download="Koushani_Halder_Resume.pdf"
                className="home-secondary-button"
              >
                Resume <Download size={17} />
              </a>
            </motion.div>

            <motion.div variants={reveal} className="home-socials">
              <a
                href="https://github.com/Koushani5X"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={23} />
              </a>
              <a
                href="https://www.linkedin.com/in/koushani-halder-483ba93b8"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={23} />
              </a>
              <a
                href="mailto:koushanihalder1234@gmail.com"
                aria-label="Email"
              >
                <Mail size={22} />
              </a>
            </motion.div>
          </motion.div>

          <motion.aside
            className="home-profile-area"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            <div className="home-profile-frame">
              <div className="home-profile-image">
                <img
                  src="/profile.webp"
                  alt="Koushani's profile illustration"
                />
              </div>
            </div>

            <div className="home-location">
              <p className="home-eyebrow">BASED IN</p>
              <p>Barrackpore, West Bengal, India</p>
            </div>

            <p className="home-eyebrow home-about-label">
              A little about my work
            </p>

            <div className="home-interest-list">
              {[
                {
                  title: 'Software Development',
                  description:
                    'Building applications, working with databases and exploring software architecture.',
                },
                {
                  title: 'Data & Analytics',
                  description:
                    'Exploring datasets, identifying patterns and understanding information through visualisation.',
                },
                {
                  title: 'Machine Learning',
                  description:
                    'Experimenting with predictive models, clustering techniques and machine learning algorithms.',
                },
              ].map((item) => (
                <div className="home-interest" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </section>

      {/* TOOLS & TECHNOLOGIES */}
      <section className="home-section home-toolkit">
        <div className="home-container">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Tools & Technologies"
            description="Technologies and tools I use while exploring software development, working with data and building practical projects."
          />

          <div className="home-skill-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                key={group.title}
                className="home-card home-skill-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={reveal}
              >
                <div className="home-card-number">
                  <span>0{index + 1}</span>
                  <i />
                </div>

                <h3>{group.title}</h3>

                <div className="home-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="home-section home-languages">
        <div className="home-container">
          <SectionHeading
            number="04"
            eyebrow="LANGUAGES"
            title="Languages"
            description="A few languages that are part of my everyday conversations."
          />

          <div className="home-language-grid">
            {languages.map((language, index) => (
              <motion.article
                className="home-card home-language-card"
                key={language}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
              >
                <span>0{index + 1}</span>
                <h3>{language}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="home-section home-work">
        <div className="home-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <div className="home-section-heading">
              <div>
                <p className="home-eyebrow">SELECTED WORK</p>
                <h2>Things I've been building<span>.</span></h2>
              </div>

              <Link to="/projects" className="home-text-link">
                All projects <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>

          <div className="home-project-list">
            {projects.map((project) => (
              <motion.article
                key={project.number}
                className="home-project-row"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
              >
                <span className="home-project-number">{project.number}</span>

                <div className="home-project-title">
                  <p>{project.type}</p>
                  <h3>{project.name}</h3>
                </div>

                <div className="home-project-details">
                  <p>{project.description}</p>
                  <span>{project.stack}</span>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                  className="home-project-link"
                >
                  <ArrowUpRight size={19} />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="home-section home-education">
        <motion.div
          className="home-container home-education-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
        >
          <div>
            <p className="home-eyebrow">ACADEMIC BACKGROUND</p>
            <h2>Learning is an ongoing process<span>.</span></h2>

            <Link to="/credentials" className="home-text-link">
              Explore credentials <ArrowRight size={17} />
            </Link>
          </div>

          <div className="home-education-card">
            <p className="home-eyebrow">2025 — 2029 / EXPECTED</p>
            <h3>Bachelor of Technology</h3>
            <p>Computer Science & Engineering</p>
            <span>B.P. Poddar Institute of Management and Technology</span>
            <span>MAKAUT</span>
          </div>
        </motion.div>
      </section>

      {/* CONTACT INVITATION */}
      <section className="home-section home-contact">
        <motion.div
          className="home-container home-contact-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
        >
          <div>
            <p className="home-eyebrow">GET IN TOUCH</p>
            <h2>Interested in connecting<span>?</span></h2>
            <p>
              I'm always interested in learning from others, discussing
              technology and exploring opportunities to apply my skills
              through meaningful projects and collaboration.
            </p>
          </div>

          <Link to="/contact" className="home-text-link">
            Let's talk <ArrowUpRight size={19} />
          </Link>
        </motion.div>
      </section>
    </main>
  )
}

export default Home