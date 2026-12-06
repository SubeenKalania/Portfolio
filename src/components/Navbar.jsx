import { FaHome, FaGithub, FaBriefcase, FaRoute, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Hanginglink from "./Hanginglink";

const navlinks = [
  { name: "Home", to: "/", icon: FaHome, length: 90, color: "#FF72C6" },
  { name: "Work", to: "/work", icon: FaBriefcase, length: 140, color: "#783AFF" },
  { name: "Journey", to: "/journey", icon: FaRoute, length: 85, color: "#4263FF" },
  { name: "LeetCode", href: "https://leetcode.com/u/2tuwIbxVUd/", icon: SiLeetcode, length: 120, color: "#FF72C6" },
  { name: "GitHub", href: "https://github.com/SubeenKalania", icon: FaGithub, length: 72, color: "#783AFF" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/subeen-kalania", icon: FaLinkedin, length: 130, color: "#4263FF" },
  { name: "Email", href: "mailto:subeenkalania.work@gmail.com", icon: FaEnvelope, length: 65, color: "#FF72C6" },
  { name: "Resume", href: "#", icon: FaFileAlt, length: 86, color: "#783AFF" },
];

function Navbar() {
  return (
    <nav className="flex justify-between text-paper z-20">
      <p
        className="p-6"
        style={{ filter: `drop-shadow(0 0 4px #FF72C6) drop-shadow(0 0 18px #FF72C6)` }}
      >
        Subeen Kalania
      </p>
      <div className="flex items-start gap-10 px-10 pb-11">
        {navlinks.map((link) => (
          <Hanginglink key={link.name} link={link} />
        ))}
      </div>
    </nav>
  );
}

export default Navbar;