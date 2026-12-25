import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Zainab Umar",
    feedback:
      "Luxury Interior transformed my living room into a paradise. The colors, furniture, and overall vibe were just perfect!",
    image: "/assets/images/client3.jpg",
  },
  {
    name: "Abdullatif Ajedekun",
    feedback:
      "Professional, creative, and timely service. I couldn't have asked for a better interior design partner.",
    image: "/assets/images/client2.jpg",
  },
  {
    name: "Ejedike Rugdof",
    feedback:
      "From design to execution, their team was supportive and skilled. Highly recommend them for premium interior design!",
    image: "/assets/images/client1.jpg",
  },
];

const TestimonialsSection = () => (
  <section className="section-pad bg-ivory">
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center after:h-px after:w-10 after:bg-gold">
          Client Stories
        </p>
        <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-primary sm:text-5xl">
          What Our Clients Say
        </h2>
        <div className="gold-rule mx-auto mt-7" />
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.figure
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.65,
              delay: 0.09 * index,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col rounded-[1.75rem] border border-primary/5 bg-white p-8 shadow-card transition duration-500 hover:-translate-y-2 hover:shadow-elegant"
          >
            <FaQuoteLeft className="text-3xl text-gold" aria-hidden="true" />
            <div
              className="mt-5 flex gap-1 text-gold"
              aria-label="Five star rating"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-ink/75">
              &ldquo;{testimonial.feedback}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-cream pt-6">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                loading="lazy"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/50 ring-offset-2"
              />
              <span>
                <span className="block font-serif text-lg font-semibold text-ink">
                  {testimonial.name}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">
                  Happy client
                </span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
