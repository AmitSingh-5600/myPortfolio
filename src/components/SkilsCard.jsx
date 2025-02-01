import SectionTitle from "./SectionTitle";
import Skill from "./Skill";
import { skills } from "../data";

function SkilsCard() {
  return (
    <div className="bg-slate-200">
      <SectionTitle />
      <div className="grid gap-4 w-full bg-gray-200 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mx-auto max-w-7xl p-4 m-4">
        {skills.map((x) => {
          return (
            <Skill key={x.id} icon={x.icon} title={x.title} text={x.text} />
          );
        })}
      </div>
    </div>
  );
}

export default SkilsCard;
