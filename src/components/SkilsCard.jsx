import SectionTitle from "./SectionTitle";
import { skills } from "../data";

function SkilsCard() {
  return (
    <div id="skills">
      <SectionTitle />
      <div className="grid m-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto">
        {skills.map((skill) => {
          return (
            <div key={skill.id} className="p-4">
              <div>{skill.icon}</div>
              <h3 className="text-xl font-bold">{skill.title}</h3>
              <p>{skill.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SkilsCard;
