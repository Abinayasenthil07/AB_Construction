import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  DraftingCompass,
  Hammer,
  Home,
  Layers,
} from 'lucide-react'
import './Services.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const services = [
  {
    number: '01',
    category: 'Residential',
    title: 'Residential Construction',
    description:
      'We build custom homes, villas, and multi-family residences engineered for lasting structural durability and everyday comfort. From foundation work and masonry to final finishing, every phase is executed with careful material selection and attentive site supervision. Each residence is shaped around your plot dimensions, functional layout, and budget.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=88',
    alt: 'Modern custom residential building exterior',
    icon: Home,
  },
  {
    number: '02',
    category: 'Commercial',
    title: 'Commercial Construction',
    description:
      'Our team constructs offices, retail spaces, and mixed-use commercial buildings designed for efficient workflows and long-term performance. We coordinate structural framing, utility routing, and building services to align with practical operational needs. Disciplined scheduling keeps site progress steady for reliable handover.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=88',
    alt: 'Modern commercial building facade',
    icon: Building2,
  },
  {
    number: '03',
    category: 'Renovation',
    title: 'Renovation & Remodeling',
    description:
      'We upgrade, reconfigure, and restore existing residential and commercial properties to improve usability, structural integrity, and visual appeal. Whether modifying internal layouts, strengthening older structural elements, or modernizing workspaces, our methods respect the existing building frame. Phased execution and site protection help minimize disruption.',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=88',
    alt: 'Remodeled residential interior living space',
    icon: Hammer,
  },
  {
    number: '04',
    category: 'Engineering',
    title: 'Structural & Civil Engineering',
    description:
      'Sound engineering forms the foundation of every safe and durable structure. We support projects with practical civil and structural engineering input covering foundation planning, load-bearing framing, reinforcement detailing, and site preparation. Clear technical drawings and on-site checks resolve buildability issues early.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=88',
    alt: 'Structural construction framework and civil engineering site',
    icon: DraftingCompass,
  },
  {
    number: '05',
    category: 'Management',
    title: 'Project Planning & Management',
    description:
      'Reliable construction outcomes depend on clear sequencing, cost discipline, and coordinated execution on site. We organize work schedules, material procurement timelines, trade coordination, and regular progress inspections from mobilization through completion. Clients receive straightforward updates and clear accountability at each milestone.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=88',
    alt: 'Architectural blueprints and construction planning documents',
    icon: ClipboardCheck,
  },
  {
    number: '06',
    category: 'Finishing',
    title: 'Interior & Exterior Works',
    description:
      'We deliver complete interior and exterior finishing works including flooring, plastering, false ceilings, painting, facade treatments, and boundary structures. Careful surface preparation, weatherproofing, and alignment ensure a clean, cohesive result inside and out. Every detail is finished to withstand daily use and local climate conditions.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=88',
    alt: 'Modern architectural interior and exterior finishing',
    icon: Layers,
  },
]

const approach = [
  ['01', 'Site Assessment', 'Evaluate site conditions, project scope, and functional requirements in detail.'],
  ['02', 'Technical Planning', 'Prepare practical engineering plans, schedules, and material specifications.'],
  ['03', 'Disciplined Execution', 'Coordinate skilled trades and site operations with consistent quality checks.'],
  ['04', 'Final Inspection', 'Verify workmanship, finishing standards, and readiness for smooth handover.'],
]

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <motion.div
          className="services-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="services-hero__overlay" />
        <div className="site-container services-hero__content">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            WHAT WE DO
          </motion.p>
          <motion.h1
            id="services-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            ENGINEERING SOLUTIONS.
            <span> BUILT AROUND YOU.</span>
          </motion.h1>
          <motion.p
            className="services-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Delivering practical construction solutions through engineering knowledge, quality and
            professional execution.
          </motion.p>
          <motion.nav
            className="services-breadcrumb"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Our Services</span>
          </motion.nav>
        </div>
      </section>

      <section className="services-showcase">
        <div className="site-container">
          <motion.div className="services-showcase__heading" {...reveal}>
            <p className="services-eyebrow">Our Services</p>
            <h2>OUR EXPERTISE. YOUR VISION.</h2>
          </motion.div>

          <div className="service-editorial">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.article
                  className={`service-editorial__item ${index % 2 ? 'service-editorial__item--reverse' : ''}`}
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    className="service-editorial__image"
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span>{service.number}</span>
                  </motion.div>
                  <div className="service-editorial__copy">
                    <motion.span
                      className="service-editorial__icon"
                      whileHover={{ y: -2, scale: 1.06 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Icon size={24} strokeWidth={1.6} />
                    </motion.span>
                    <p>{service.number} / {service.category}</p>
                    <h3>{service.title}</h3>
                    <p className="service-editorial__description">{service.description}</p>
                    <Link to="/contact">
                      Discuss this service <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-approach">
        <div className="site-container">
          <motion.div className="services-section-heading" {...reveal}>
            <p className="services-eyebrow">How We Work</p>
            <h2>A CLEAR APPROACH FROM IDEA TO EXECUTION</h2>
          </motion.div>
          <motion.div
            className="services-approach__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {approach.map(([number, title, text]) => (
              <motion.article
                key={title}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="services-cta">
        <motion.div className="services-cta__inner" {...reveal}>
          <p className="services-eyebrow">Start a Conversation</p>
          <h2>READY TO DISCUSS YOUR REQUIREMENTS?</h2>
          <p>Connect with AB CONSTRUCTIONS to discuss your construction scope, timeline, and project requirements.</p>
          <div className="services-cta__actions">
            <Link className="services-cta__button services-cta__button--primary" to="/contact">
              GET IN TOUCH <ArrowRight size={18} />
            </Link>
            <Link className="services-cta__button" to="/projects">
              VIEW PROJECTS <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default Services
