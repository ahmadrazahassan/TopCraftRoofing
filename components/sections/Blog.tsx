import Image from "next/image";
import { ArrowRight, ArrowUpRight, Tag, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { blogPosts } from "@/lib/data";

export function Blog() {
  return (
    <section id="blog" className="scroll-mt-28 bg-cream py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-[clamp(32px,4vw,48px)] font-bold text-dark">
                <AnimatedText text="Blog & Roofing tips" />
              </h2>
              <p className="mt-2 text-body">
                Practical advice to help you protect and maintain your roof.
              </p>
            </div>
            <Button href="#blog" icon={ArrowRight}>
              See all blogs
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.title} delay={i * 0.1}>
              <article
                className="h-full overflow-hidden rounded-[14px] bg-card"
              >
                {/* Meta row */}
                <div className="mb-3 flex justify-between px-5 pt-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-body">
                    <Tag className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-body">
                    <Calendar
                      className="h-3.5 w-3.5 text-yellow"
                      aria-hidden="true"
                    />
                    {post.date}
                  </span>
                </div>

                {/* Image */}
                <div className="px-5">
                  <div className="relative h-48 w-full overflow-hidden rounded-[10px]">
                    <Image
                      src={post.image}
                      alt={post.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Title row */}
                <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-5">
                  <h3 className="cursor-pointer text-base font-semibold text-dark transition-colors hover:text-yellow">
                    {post.title}
                  </h3>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-body"
                    aria-hidden="true"
                  />
                </div>
              </article>
              </Reveal>
            ))}
          </div>
      </div>
    </section>
  );
}
