import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Modern Living Room",
    category: "Residential",
    description:
      "A stylish and comfortable living space with neutral tones and green accents.",
    image: "/assets/images/living-room.webp",
  },
  {
    id: 2,
    title: "Elegant Bedroom",
    category: "Residential",
    description:
      "Minimalist design featuring white and grey with warm, layered lighting.",
    image: "/assets/images/bed-room.webp",
  },
  {
    id: 3,
    title: "Contemporary Office",
    category: "Commercial",
    description:
      "A productivity-enhancing space with a sleek grey palette and green decor.",
    image: "/assets/images/modern-office.jpg",
  },
];

const FeaturedProjects = () => (
  <section className="section-pad relative overflow-hidden bg-primary text-white">
    <div
      className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      aria-hidden="true"
    />
    <div className="container relative">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Selected Work</p>
          <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Featured Projects
          </h2>
          <p className="mt-5 leading-relaxed text-white/70">
            A glimpse of the homes and workplaces we have transformed across
            Kano and beyond.
          </p>
        </div>
        <Link to="/gallery" className="btn-glass">
          Explore the gallery <FaArrowRight aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: 0.1 * index,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group relative overflow-hidden rounded-[1.75rem] shadow-elegant-lg ${index === 1 ? "md:-translate-y-6" : ""}`}
          >
            <Link
              to="/gallery"
              aria-label={`View ${project.title} in the gallery`}
              className="block"
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-700 ease-out group-hover:scale-110 sm:aspect-[4/3] md:aspect-[3/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/95 via-luxury-dark/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-light">
                  {project.category}
                </p>
                <h3 className="mt-2 font-serif text-[28px] font-semibold leading-tight">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
                  {project.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                  View project{" "}
                  <FaArrowRight
                    className="transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedProjects;
