import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  ClipboardCheck,
  Compass,
  Hammer,
  Lightbulb,
  ShieldCheck,
  Handshake,
  Check,
} from 'lucide-react'
import './About.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

const values = [
  { title: 'Quality', text: 'Maintaining high construction standards.', icon: Award },
  { title: 'Integrity', text: 'Working with honesty and transparency.', icon: Handshake },
  { title: 'Safety', text: 'Prioritizing safe construction practices.', icon: ShieldCheck },
  { title: 'Innovation', text: 'Adopting practical and effective solutions.', icon: Lightbulb },
  { title: 'Commitment', text: 'Focusing on customer satisfaction.', icon: Check },
]

const highlights = [
  {
    category: 'ENGINEERING',
    title: 'Engineering-focused approach.',
    description:
      'Every structural decision is grounded in sound technical analysis and practical engineering judgment.',
    icon: Compass,
  },
  {
    category: 'QUALITY',
    title: 'Quality-conscious execution.',
    description:
      'Disciplined site supervision, verified materials, and attention to workmanship at every stage.',
    icon: ShieldCheck,
  },
  {
    category: 'PLANNING',
    title: 'Professional project planning.',
    description:
      'Structured schedules, clear coordination, and proactive milestone tracking from start to handover.',
    icon: ClipboardCheck,
  },
  {
    category: 'CLIENT COMMITMENT',
    title: 'Customer-oriented service.',
    description:
      'Transparent communication and dependable accountability tailored to your project goals.',
    icon: Handshake,
  },
]

function About() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <motion.div
          className="about-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="about-hero__overlay" />
        <div className="site-container about-hero__content">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            ABOUT AB CONSTRUCTIONS
          </motion.p>
          <motion.h1
            id="about-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            BUILDING TRUST.
            <span> CREATING THE FUTURE.</span>
          </motion.h1>
          <motion.p
            className="about-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Driven by engineering expertise and a commitment to quality construction.
          </motion.p>
          <motion.nav
            className="breadcrumb"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </motion.nav>
        </div>
      </section>

      <section className="about-intro">
        <div className="site-container about-intro__grid">
          <motion.div
            className="about-intro__image-wrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-intro__accent" aria-hidden="true" />
            <motion.img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=88"
              alt="Completed modern architectural building"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
          <motion.div className="about-intro__copy" {...reveal}>
            <p className="about-eyebrow">Who We Are</p>
            <h2>BUILT ON ENGINEERING PURPOSE.</h2>
            <p>
              AB CONSTRUCTIONS is a construction company focused on delivering dependable building
              solutions through professional engineering practices, quality workmanship and attention
              to detail.
            </p>
            <p>
              We remain committed to customer satisfaction and responsible project execution, applying
              careful planning and practical thinking to every phase of construction.
            </p>
            <blockquote>STRONG FOUNDATIONS. LASTING IMPACT.</blockquote>
          </motion.div>
        </div>
      </section>

      <section className="mission-vision">
        <motion.div className="mission-vision__panel mission-panel" {...reveal}>
          <div className="mission-vision__visual mission-visual">
            <Hammer size={64} strokeWidth={1} />
          </div>
          <div className="mission-vision__copy">
            <p className="about-eyebrow">Our Purpose</p>
            <h2>OUR MISSION</h2>
            <p>
              To deliver quality construction solutions through engineering excellence, careful
              planning and professional execution.
            </p>
          </div>
        </motion.div>
        <motion.div className="mission-vision__panel vision-panel" {...reveal}>
          <div className="mission-vision__copy">
            <p className="about-eyebrow">Our Direction</p>
            <h2>OUR VISION</h2>
            <p>
              To become a trusted construction company recognized for quality, reliability and
              customer satisfaction.
            </p>
          </div>
          <div className="mission-vision__visual vision-visual">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
              alt="Modern commercial interior"
              loading="lazy"
            />
          </div>
        </motion.div>
      </section>

      <section className="values about-section">
        <div className="site-container">
          <motion.div className="values__heading" {...reveal}>
            <p className="about-eyebrow">What Defines Us</p>
            <h2>WHAT DEFINES US</h2>
          </motion.div>
          <motion.div
            className="values__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {values.map((value) => {
              const Icon = value.icon
              return (
                <motion.article
                  className="value-item"
                  key={value.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Icon size={30} strokeWidth={1.5} />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="why-choose about-section">
        <div className="site-container">
          <motion.div className="why-choose__heading" {...reveal}>
            <p className="about-eyebrow">Why AB Constructions</p>
            <h2>WHY CHOOSE AB CONSTRUCTIONS?</h2>
          </motion.div>
          <div className="why-choose__grid">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <motion.article
                  className="why-item"
                  key={highlight.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="why-item__top">
                    <span className="why-item__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                    <span className="why-item__category">{highlight.category}</span>
                  </div>
                  <h3>{highlight.title}</h3>
                  <p className="why-item__description">{highlight.description}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <motion.div className="about-cta__inner" {...reveal}>
          <p className="about-eyebrow">Start a Conversation</p>
          <h2>LET&apos;S BUILD SOMETHING MEANINGFUL.</h2>
          <p>
            Have a construction project in mind? Connect with AB CONSTRUCTIONS and discuss your
            requirements.
          </p>
          <div className="about-cta__actions">
            <Link className="about-cta__button about-cta__button--primary" to="/projects">
              EXPLORE OUR PROJECTS <ArrowRight size={18} />
            </Link>
            <Link className="about-cta__button" to="/contact">
              CONTACT US <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default About
