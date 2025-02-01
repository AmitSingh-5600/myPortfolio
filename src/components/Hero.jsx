import Coding from "../assets/Coding.svg";
import { FaGithubSquare, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <div className="bg-emerald-100 md:slate-100 lg:bg-blue-100 xl:bg-red-100">
      <section className="relative">
        <article className="h-[100vh] flex absolute">
          <div className=" my-auto pl-8">
            <h1 className="text-6xl font-bold">I&apos;m Amit Singh</h1>
            <h2 className="text-2xl font-bold text-gray-600 mb-2">
              Full-Stack Developer
            </h2>
            <p className="text-md font-medium text-gray-600">
              &quot;Simplicity is my lens to uncover the essence of
              complexity.&quot;
            </p>
            <div className="flex gap-2">
              <a href="https://github.com/AmitSingh-5600" target="_blank">
                <FaGithubSquare className="h-8 w-8 text-gray-600 hover:text-black" />
              </a>
              <a
                href="https://www.linkedin.com/in/amit-singh5600/"
                target="_blank"
              >
                <FaLinkedin className="h-8 w-8 text-gray-600 hover:text-black" />
              </a>
            </div>
          </div>
        </article>

        <article className="flex justify-end">
          <img src={Coding} alt="Hero Image" className="h-screen " />
        </article>
      </section>
    </div>
  );
}

export default Hero;
