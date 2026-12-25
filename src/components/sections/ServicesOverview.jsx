import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome,
  FaBuilding,
  FaShoppingBag,
  FaPencilRuler,
  FaLightbulb,
  FaChair,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Residential Design",
    description:
      "Transform your home into a luxurious sanctuary that reflects your personal style and enhances your lifestyle.",
    icon: <FaHome />,
  },
  {
    id: 2,
    title: "Commercial Spaces",
    description:
      "Create impressive commercial environments that boost productivity and leave lasting impressions on clients.",
    icon: <FaBuilding />,
  },
  {
    id: 3,
    title: "Retail Design",
    description:
      "Design captivating retail spaces that enhance the shopping experience and increase customer engagement.",
    icon: <FaShoppingBag />,
  },
  {
    id: 4,
    title: "Space Planning",
    description:
      "Optimize your space for functionality and flow with our expert space planning and layout services.",
    icon: <FaPencilRuler />,
  },
  {
    id: 5,
    title: "Concept Development",
    description:
      "Bring your vision to life with innovative concept development tailored to your specific needs and preferences.",
    icon: <FaLightbulb />,
  },
  {
    id: 6,
    title: "Custom Furniture",
    description:
      "Elevate your space with bespoke furniture pieces designed specifically for your unique requirements.",
    icon: <FaChair />,
  },
];

const ServicesOverview = () => (
  <section className="section-pad bg-cream/70">
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center after:h-px after:w-10 after:bg-gold">
          Our Expertise
        </p>
        <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-primary sm:text-5xl">
          Comprehensive Design Services
        </h2>
        <div className="gold-rule mx-auto mt-7" />
        <p className="mt-6 leading-relaxed text-ink/65">
          From concept to completion, we provide end-to-end interior design
          solutions tailored to your unique vision and requirements.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.65,
              delay: 0.07 * index,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative overflow-hidden rounded-[1.75rem] border border-primary/5 bg-white p-8 shadow-card transition duration-500 hover:-translate-y-2 hover:shadow-elegant-lg"
          >
            <span
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-light transition-transform duration-500 group-hover:scale-x-100"
              aria-hidden="true"
            />
            <span
              className="absolute right-7 top-6 font-serif text-5xl font-semibold text-primary/5"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary text-2xl text-gold-light shadow-elegant transition duration-500 group-hover:bg-gold group-hover:text-luxury-dark">
              {service.icon}
            </div>
            <h3 className="mt-7 font-serif text-[26px] font-semibold text-ink">
              {service.title}
            </h3>
            <p className="mt-3 leading-relaxed text-ink/65">
              {service.description}
            </p>
            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold-dark transition hover:gap-3 hover:text-primary"
            >
              Learn more <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
          </motion.article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link to="/services" className="btn-emerald">
          View all services <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default ServicesOverview;
