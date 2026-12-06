import { PiFileCSharpFill, PiFileSqlFill } from "react-icons/pi";
import { FaReact, FaGithub } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { IoAnalyticsSharp } from "react-icons/io5";

const TechStack = () => {
  const techStack = [
    { id: 1, naziv: ".NET Core & Framework", icon: <PiFileCSharpFill size={40} color="green" /> },
    { id: 2, naziv: "React & React Native", icon: <FaReact size={40} color="lightblue" /> },
    { id: 3, naziv: "SQL (MSSQL, MySQL)", icon: <PiFileSqlFill size={40} color="orange" /> },
    { id: 4, naziv: "PowerBI", icon: <IoAnalyticsSharp size={40} color="goldenrod" /> },
    { id: 5, naziv: "Azure", icon: <VscAzure size={40} color="blue" /> },
    { id: 6, naziv: "GitHub (Git)", icon: <FaGithub size={40} color="black" /> },
  ];

  const petlja = [...techStack, ...techStack];

  return (
    <div className="divTechStack">
      <div className="techTrack">
        {petlja.map((t, i) => (
          <div
            className="divTech"
            key={`${t.id}-${i}`}
            aria-hidden={i >= techStack.length}
          >
            <span className="iconTech">{t.icon}</span>
            <p className="txtTech">{t.naziv}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;