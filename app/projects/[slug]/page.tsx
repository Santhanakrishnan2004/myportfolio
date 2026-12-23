import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { InnerHeader } from "@/components/inner-header";
import { Matchbox } from "@/components/matchbox";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <InnerHeader />
      <main className="sheet project">
        <Matchbox slug={project.slug} year={project.year} />
        <div>
          <h1>{project.title}</h1>
          <p className="lede">{project.longDescription ?? project.description}</p>
          <dl className="stack">
            <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
            <div><dt>Type</dt><dd>{project.category}</dd></div>
            <div><dt>Year</dt><dd>{project.year}</dd></div>
          </dl>
          <p className="actions">
            {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">Open demo</a>}
            {project.github && <a className="btn line-btn" href={project.github} target="_blank" rel="noopener noreferrer">View code</a>}
          </p>
          {project.image && <Image src={project.image} alt={`${project.title} screenshot`} width={1280} height={360} />}
          <p className="links"><Link href={`/projects/${next.slug}`}>Next: {next.title}</Link></p>
        </div>
      </main>
    </>
  );
}
