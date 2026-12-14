import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import Container from '../components/Container.jsx';
import Loader from '../components/Loader.jsx';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ProjectMarkdown from '../components/ProjectMarkdown.jsx';
import ImageLightbox from '../components/ImageLightbox.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { publicApi } from '../lib/api.js';
import { setPageMeta } from '../utils/seo.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data: project, loading, error } = useFetch(() => publicApi.project(slug), [slug]);
  const [enlargedShot, setEnlargedShot] = useState(null);

  useEffect(() => {
    if (project) {
      setPageMeta({ title: `${project.title} — Project`, description: project.short_description });
    }
  }, [project]);

  return (
    <Layout>
      <Container className="py-16">
        <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>

        {loading && <Loader label="Loading project…" />}
        {!loading && (error || !project) && (
          <EmptyState title="Project not found" description="It may have been unpublished or the link is incorrect." />
        )}

        {!loading && project && (
          <article className="space-y-12">
            {project.featured_image && (
              <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-primary-950/40">
                <img src={project.featured_image} alt={project.title} className="h-full w-full object-cover" />
              </div>
            )}

            <header className="grid gap-8 lg:grid-cols-[1fr_minmax(260px,320px)] lg:items-start lg:gap-10">
              <div>
                {project.category && <Badge tone="primary">{project.category}</Badge>}
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{project.title}</h1>
                {project.short_description && (
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/60">{project.short_description}</p>
                )}
              </div>

              <aside className="h-fit space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:sticky lg:top-24">
                {project.technologies?.length > 0 && (
                  <div>
                    <h2 className="mb-2 text-sm font-semibold text-ink">Technologies</h2>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-col gap-3">
                  {project.live_url && (
                    <Button as="a" href={project.live_url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </Button>
                  )}
                  {project.github_url && (
                    <Button as="a" href={project.github_url} target="_blank" rel="noopener noreferrer" variant="outline">
                      <Github className="h-4 w-4" /> GitHub
                    </Button>
                  )}
                </div>
              </aside>
            </header>

            {(project.full_description || project.images?.length > 0) && (
              <section
                aria-label="Project details"
                className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12"
              >
                {project.full_description ? (
                  <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-8 sm:px-8">
                    <ProjectMarkdown>{project.full_description}</ProjectMarkdown>
                  </div>
                ) : null}

                {project.images?.length > 0 && (
                  <div
                    className={`min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1 ${
                      !project.full_description ? 'mx-auto w-full max-w-3xl lg:col-span-2' : ''
                    }`}
                  >
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink/50">Screenshots</h2>
                    <p className="mb-4 text-xs text-ink/40">Click an image to enlarge</p>
                    <div className="flex flex-col gap-5">
                      {project.images.map((img) => (
                        <figure
                          key={img.id}
                          className="overflow-hidden rounded-xl border border-white/10 bg-primary-950/40"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setEnlargedShot({
                                src: img.image_url,
                                alt: img.caption || project.title,
                                caption: img.caption,
                              })
                            }
                            className="group block w-full cursor-zoom-in text-left transition hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                          >
                            <img
                              src={img.image_url}
                              alt={img.caption || project.title}
                              className="w-full object-contain"
                            />
                          </button>
                          {img.caption && <figcaption className="p-3 text-xs text-ink/50">{img.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </article>
        )}

        <ImageLightbox
          open={!!enlargedShot}
          src={enlargedShot?.src}
          alt={enlargedShot?.alt}
          caption={enlargedShot?.caption}
          onClose={() => setEnlargedShot(null)}
        />
      </Container>
    </Layout>
  );
}