import Questions from "../assets/Questions.svg";

function About() {
  return (
    <div id="about" className="bg-white py-4">
      <div className="m-8 md:flex">
        <div className="">
          <img src={Questions} className="h-[50vh] mx-auto" />
        </div>
        <div className="flex-1 my-auto">
          <div>
            <h2 className="text-xl font-semibold">Code, Logic & Creativity</h2>
            <hr className=" h-0.5 bg-emerald-400" />
            <p className="mt-8">
              I’m a passionate Full-Stack Developer who loves turning ideas into
              interactive and scalable web applications. With expertise in
              React, Node.js, and modern web technologies, I focus on building
              clean, efficient, and user-friendly solutions. I thrive on solving
              challenges, learning new skills, and pushing the boundaries of
              innovation. Let’s build something amazing!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
