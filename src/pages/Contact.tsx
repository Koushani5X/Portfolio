
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, ExternalLink } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaHackerrank, FaKaggle } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import './Contact.css'

const profiles = [
  {
    name: 'GitHub',
    detail: 'Projects, repositories and code',
    url: 'https://github.com/Koushani5X',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    detail: 'Professional network and updates',
    url: 'https://www.linkedin.com/in/koushani-halder-483ba93b8',
    icon: FaLinkedinIn,
  },
  {
    name: 'HackerRank',
    detail: 'Programming practice and challenges',
    url: 'https://www.hackerrank.com/profile/koushanihalder15',
    icon: FaHackerrank,
  },
  {
    name: 'LeetCode',
    detail: 'Data structures and algorithms practice',
    url: 'https://leetcode.com/u/5LAA1RZ86z/',
    icon: SiLeetcode,
  },
  {
    name: 'Kaggle',
    detail: 'Data science and machine learning',
    url: 'https://www.kaggle.com/koushani15',
    icon: FaKaggle,
  },
]

function Contact() {
  return (
    <main className="contact-page min-h-screen px-6 pb-24 pt-36">
      <div className="contact-watermark" aria-hidden="true">K</div>
      <div className="contact-stripes" aria-hidden="true" />

      <div className="contact-content mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 max-w-3xl"
        >
          <p className="contact-eyebrow mb-5">GET IN TOUCH</p>

          <h1 className="contact-title mb-7">
            Let's start a <span>conversation.</span>
          </h1>

          <p className="contact-copy max-w-2xl text-base md:text-lg">
            Have a thought, an idea, or just a hello? Whether it's sharing ideas, talking about technology, or just having a coffee and a little chat, I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="contact-eyebrow mb-6">DIRECT CONTACT</p>

            <div className="contact-card rounded-2xl border p-7 md:p-8">
              <div className="contact-icon mb-6 flex h-12 w-12 items-center justify-center rounded-xl border">
                <Mail size={23} />
              </div>

              <h2 className="contact-heading mb-3 text-xl font-bold">
                Email
              </h2>

              <p className="contact-copy mb-6 text-sm">
                For professional enquiries, opportunities or simply to connect.
              </p>

              <a
                href="mailto:koushanihalder1234@gmail.com"
                className="contact-email inline-flex items-center gap-2 break-all text-sm font-semibold"
              >
                koushanihalder1234@gmail.com
                <ArrowUpRight size={16} className="shrink-0" />
              </a>
            </div>

            <div className="mt-10">
              <p className="contact-eyebrow mb-5">OPEN TO</p>

              <div className="space-y-4">
                <p className="contact-opportunity text-lg font-semibold md:text-xl">
                  Software Development Internships
                </p>

                <p className="contact-opportunity text-lg font-semibold md:text-xl">
                  Project Collaborations
                </p>

                <p className="contact-opportunity text-lg font-semibold md:text-xl">
                  Technical Discussions & Learning
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="contact-eyebrow mb-6">FIND ME ONLINE</p>

            <div className="space-y-3">
              {profiles.map((profile) => {
                const ProfileIcon = profile.icon

                return (
                  <a
                    key={profile.name}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-profile group flex items-center justify-between gap-4 rounded-xl border p-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="contact-profile-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border">
                        <ProfileIcon size={21} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="contact-heading font-semibold">
                          {profile.name}
                        </h3>

                        <p className="contact-muted mt-1 text-xs">
                          {profile.detail}
                        </p>
                      </div>
                    </div>

                    <ExternalLink
                      size={17}
                      className="contact-external shrink-0 transition"
                    />
                  </a>
                )
              })}
            </div>
          </motion.section>
        </div>

        <div className="contact-footer mt-20 border-t pt-8">
          <p className="contact-footer-text text-xl font-semibold tracking-tight md:text-2xl">
            Every connection starts somewhere.
          </p>
        </div>

      </div>
    </main>
  )
}

export default Contact
