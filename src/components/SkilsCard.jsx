import SectionTitle from "./SectionTitle";
import { skills } from "../data";

function SkilsCard() {
  return (
    <div id="skills" className="mx-8">
      <SectionTitle />
      <div className="grid m-8  md:grid-cols-2 lg:grid-cols-2 mx-auto xl:grid-cols-4">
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
