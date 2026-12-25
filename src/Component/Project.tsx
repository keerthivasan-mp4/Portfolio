import {projectsData} from "../data/Projects"

export default function Project(){
    return (
      // section is a overall container
      <section
        id="project"
        className="grid grid-cols-1 gap-6 px-4 md:grid-cols-2 md:px-8 lg:grid-cols-3  "
      >
        {/* Heading */}
        <h2 className="mb-10 text-5xl font-serif md:text-6xl lg:text-7xl">
          My Work
        </h2>
        <div className="mx-auto max-w-7xl ">
          {/* Project cards */}
          <div className=" sm:grid-cols-1 lg:grid-cols-3 grid grid-cols-1 gap-8">
            {projectsData.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-neutral-500 bg-bg p-2 transition-transform duration-300 hover:-translate-y-1 h-128 w-88 sm:border-2 sm:h-10%"
              >
                {/* Project Image */}
                <div className="h-40 w-full overflow-hidden rounded-xl bg-bg ">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Project Content */}
                <div className="px-1 pb-2 pt-4">
                  {/* Title + Date */}
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h3 className="text-3xl font-medium">{project.title}</h3>

                    {/* <span className="shrink-0 text-xs text-text">
                    {project.date}
                  </span> */}
                  </div>

                  {/* Description */}
                  <p className="mb-4 max-w-md text-xl leading-5.5 text-text font-light">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 text-xs text-text"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3">
                    {/* Code */}
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-border px-5 py-1.5 text-xs transition-colors duration-200 hover:bg-bg hover:text-"
                    >
                      CODE
                    </a>

                    {/* Live Demo */}
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs text-text transition-transform duration-200 border border-border hover:scale-105"
                    >
                      Live demo
                      <span className="text-sm">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
}