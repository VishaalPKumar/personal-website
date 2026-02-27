import { Hero } from "@/components/hero";
import { HomePreviewSection } from "@/components/home-preview-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Card } from "@/components/card";
import { Badge } from "@/components/badge";
import { getAllContent, getContentBySlug } from "@/lib/mdx";
import { Project, TravelDestination, Goal } from "@/lib/types";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";

export default function Home() {
  const projects = getAllContent<Project>("projects")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 2);

  const travels = getAllContent<TravelDestination>("travel")
    .filter((t) => !t.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const goals = getAllContent<Goal>("goals")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const about = getContentBySlug<{ title: string }>("", "about");

  const statusColor: Record<string, string> = {
    completed: "#2A9D8F",
    "in progress": "#E9C46A",
    "to do": "#6b7280",
  };

  const statusTextColor: Record<string, string> = {
    completed: "#fff",
    "in progress": "#1a1a1a",
    "to do": "#fff",
  };

  const stats = [
    { label: "Bloomberg", color: "bg-accent/10 text-accent border-accent/20" },
    { label: "UPenn '24", color: "bg-[#E9C46A]/10 text-[#E9C46A] border-[#E9C46A]/20" },
    { label: "NYC", color: "bg-[#E76F51]/10 text-[#E76F51] border-[#E76F51]/20" },
  ];

  return (
    <main>
      <Hero />

      <div className="max-w-6xl mx-auto px-6">
        {/* About Section */}
        <section className="py-20">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              {/* Left: Profile photo with gradient border */}
              <div className="flex justify-center md:justify-start">
                <div className="relative max-w-sm w-full aspect-[3/4] rounded-2xl p-1 bg-gradient-to-br from-accent via-[#E9C46A] to-[#E76F51]">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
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

              {/* Right: Name, bio, and stats */}
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-6">About Me</h2>
                <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground leading-relaxed">
                  <MDXRemote source={about.content} />
                </div>

                {/* Playful stats pills */}
                <div className="flex flex-wrap gap-3 mt-8">
                  {stats.map((stat) => (
                    <span
                      key={stat.label}
                      className={`border rounded-full px-4 py-2 text-sm font-medium ${stat.color}`}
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
                    className="border border-border rounded-lg px-5 py-3 text-sm font-medium hover:bg-accent hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/vishaalpkumar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-border rounded-lg px-5 py-3 text-sm font-medium hover:bg-accent hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Latest Projects */}
        <HomePreviewSection title="Latest Projects" href="/projects">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card key={project.slug} href={`/projects/${project.slug}`} gradient>
                {project.image && (
                  <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} label={tag} />
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </HomePreviewSection>

        {/* Recent Travels */}
        {travels.length > 0 && (
          <HomePreviewSection title="Recent Travels" href="/travel">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {travels.map((destination) => (
                <Card key={destination.slug} href={`/travel/${destination.slug}`} gradient>
                  {destination.flag && (
                    <div className="relative w-12 h-8 mb-3">
                      <Image
                        src={destination.flag}
                        alt={`${destination.title} flag`}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-semibold">{destination.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    {new Date(destination.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                    })}
                  </p>
                </Card>
              ))}
            </div>
          </HomePreviewSection>
        )}

        {/* Goals */}
        {goals.length > 0 && (
          <HomePreviewSection title="Goals" href="/goals">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {goals.map((goal) => (
                <Card key={goal.slug} gradient>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold">{goal.title}</h3>
                    <Badge
                      label={goal.status}
                      color={statusColor[goal.status] ?? "#6b7280"}
                      textColor={statusTextColor[goal.status] ?? "#fff"}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {goal.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </HomePreviewSection>
        )}
      </div>
    </main>
  );
}
