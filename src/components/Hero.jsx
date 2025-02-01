import Coding from "../assets/Coding.svg";
import { FaGithubSquare, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <div id="home" className="bg-emerald-100 ">
      <section className="relative">
        <article className="h-[100vh] flex absolute z-10">
          <div className=" my-auto pl-8 text-add-shadow">
            <h1 className="text-4xl font-bold">I&apos;m Amit Singh</h1>
            <h2 className="text-2xl font-bold text-gray-600 ">
              Full-Stack Developer
            </h2>
            <p className="text-md font-medium text-gray-600 my-2">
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

        <article className="flex justify-center lg:ml-[25%]">
          <img
            src={Coding}
            alt="Hero Image"
            className="h-screen opacity-25 sm:opacity-50 lg:opacity-100 "
          />
        </article>
      </section>
    </div>
  );
}

export default Hero;
