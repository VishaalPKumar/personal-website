import Image from "next/image";
import { Card } from "./card";
import { Badge } from "./badge";

interface ProjectCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export function ProjectCard({ slug, title, description, image, tags }: ProjectCardProps) {
  return (
    <Card href={`/projects/${slug}`} className="p-0 overflow-hidden" gradient>
      <div className="relative aspect-video w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-t-xl"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-muted-foreground line-clamp-2">{description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
      </div>
    </Card>
  );
}
