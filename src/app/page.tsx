import { Hero } from "@/components/hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getContentBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";

export default function Home() {
  const about = getContentBySlug<{ title: string }>("", "about");

  const stats = [
    { label: "Bloomberg", color: "bg-accent/10 text-accent border-accent/20" },
    { label: "UPenn '24", color: "bg-[#E9C46A]/10 text-[#E9C46A] border-[#E9C46A]/20" },
    { label: "NYC", color: "bg-[#E76F51]/10 text-[#E76F51] border-[#E76F51]/20" },
  ];

  return (
    <main>
      <Hero />

      <div className="max-w-5xl mx-auto px-6">
        {/* About Section */}
        <section className="py-24">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              {/* Profile photo with gradient border */}
              <div className="flex justify-center">
                <div className="relative max-w-xs w-full aspect-[3/4] rounded-3xl p-1 bg-gradient-to-br from-accent via-[#E9C46A] to-[#E76F51] shadow-2xl shadow-accent/10">
                  <div className="relative w-full h-full rounded-3xl overflow-hidden">
                    <Image
                      src="/images/me.JPG"
                      alt="Vishaal Kumar"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* Bio and stats */}
              <div>
                <h2 className="text-4xl font-bold tracking-tight mb-8">
                  About Me
                </h2>
                <div className="prose prose-lg prose-neutral dark:prose-invert max-w-none text-foreground/80 leading-relaxed">
                  <MDXRemote source={about.content} />
                </div>

                {/* Stats pills */}
                <div className="flex flex-wrap gap-3 mt-10">
                  {stats.map((stat) => (
                    <span
                      key={stat.label}
                      className={`border rounded-full px-5 py-2.5 text-sm font-semibold ${stat.color}`}
                    >
                      {stat.label}
                    </span>
                  ))}
                </div>

                {/* Social links */}
                <div className="flex gap-4 mt-8">
                  <a
                    href="https://github.com/VishaalPKumar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 border border-border rounded-full px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background hover:border-foreground transition-all"
                  >
                    GitHub
                    <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/vishaalpkumar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 border border-border rounded-full px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background hover:border-foreground transition-all"
                  >
                    LinkedIn
                    <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </main>
  );
}
