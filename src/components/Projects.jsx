import { PROJECTS } from "../constants";

const Projects = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
      <h1 className="my-20 text-center text-4xl">Projects</h1>
      <div>
        {PROJECTS.map((project, index) => (
          <div key={index} className="mb-8 flex flex-wrap lg:justify-center">
            {(project.image || project.link || project.links?.length > 0) && (
              <div className="w-full lg:w-1/4">
                {project.image && (
                  <img
                    src={project.image}
                    width={150}
                    height={150}
                    alt={project.title}
                    className="mb-6 h-[140px] rounded"
                  />
                )}
                {(project.links || (project.link ? [{ label: "View Project", url: project.link }] : [])).map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mr-4 underline ${project.category === "Personal project" ? "animate-pulse" : ""}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
            <div className={`w-full max-w-xl ${project.image || project.link || project.links?.length > 0 ? "lg:w-3/4" : "lg:w-full"}`}>
              {project.category && (
                <p className="mb-1 text-sm text-neutral-500">{project.category}</p>
              )}
              <h6 className="mb-2 font-semibold">{project.title}</h6>
              <p className="mb-4 text-neutral-400">{project.description}</p>

              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="mr-2 rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
