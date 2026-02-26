import { Hero } from "@/components/hero";
import { HomePreviewSection } from "@/components/home-preview-section";
import { Card } from "@/components/card";
import { Badge } from "@/components/badge";
import { getAllContent } from "@/lib/mdx";
import { Project, TravelDestination, Goal } from "@/lib/types";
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

  return (
    <main>
      <Hero />

      <div className="max-w-6xl mx-auto px-6">
        {/* Latest Projects */}
        <HomePreviewSection title="Latest Projects" href="/projects">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card key={project.slug} href={`/projects/${project.slug}`}>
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
                <Card key={destination.slug} href={`/travel/${destination.slug}`}>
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
                <Card key={goal.slug}>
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
