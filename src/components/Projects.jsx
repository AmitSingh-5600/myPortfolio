import { projects } from "../data";
import { FaGlobe, FaGithub } from "react-icons/fa";

function Projects() {
  return (
    <div id="projects">
      <div className="m-8">
        <div>
          <h2 className="text-2xl font-semibold">Projects</h2>
          <hr className=" h-1 bg-emerald-400" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
          {projects.map((project) => {
            return (
              <div key={project.id} className=" bg-white rounded-xl p-1">
                <div className="h-[180px] overflow-hidden">
                  <img src={project.img} className="rounded-t-xl"></img>
                </div>
                <div className="px-4">
                  <h3 className="text-xl font-bold mt-2 ">{project.title}</h3>

                  <ul className="text-sm list-disc text-gray-500">
                    {project.description.map((line, index) => {
                      return (
                        <ul key={index}>
                          <span className="text-[5px] align-top">🟢</span>{" "}
                          {line}
                        </ul>
                      );
                    })}
                  </ul>
                  <div className="flex gap-4 my-2">
                    <a href={project.github} target="_blank">
                      <FaGithub className="h-6 w-6 text-gray-600 hover:text-black" />
                    </a>
                    <a href={project.url} target="_blank">
                      <FaGlobe className="h-6 w-6 text-gray-600 hover:text-black" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Projects;
