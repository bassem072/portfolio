import { Quote } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import testimonials from "../../../public/testimonials.json";

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="py-20 bg-[#050505]" id="testimonials">
      <div className="container mx-auto px-6 lg:px-16 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12 font-[family-name:var(--font-space-grotesk)]">Colleague feedback</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.linkedIn} className="flex flex-col border border-white/10 rounded-2xl p-6 sm:p-8 bg-white/[0.02]">
              <Quote aria-hidden="true" className="w-7 h-7 text-primary/70 mb-4" />
              <blockquote className="text-zinc-300 leading-relaxed text-lg flex-grow">{testimonial.content}</blockquote>
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 mt-6 pt-5">
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-zinc-400">{testimonial.role}</p>
                </div>
                <a href={testimonial.linkedIn} target="_blank" rel="noopener noreferrer" aria-label={`${testimonial.name} LinkedIn profile`} className="shrink-0 p-3 rounded-lg border border-white/10 text-primary hover:bg-white/5">
                  <FaLinkedin className="w-5 h-5" />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
