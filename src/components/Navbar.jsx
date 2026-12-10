import {
  HomeIcon,
  WorkIcon,
  JourneyIcon,
  LeetCodeIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  ResumeIcon,
} from "./icons";
import { Link } from "react-router";
import HangingLink from "./HangingLink";

const navlinks = [
  { name: "Home", to: "/", icon: HomeIcon, length: 90, color: "#FF72C6" },
  { name: "Work", to: "/work", icon: WorkIcon, length: 140, color: "#783AFF" },
  { name: "Journey", to: "/journey", icon: JourneyIcon, length: 85, color: "#4263FF" },
  { name: "LeetCode", href: "https://leetcode.com/u/2tuwIbxVUd/", icon: LeetCodeIcon, length: 120, color: "#FF72C6" },
  { name: "GitHub", href: "https://github.com/SubeenKalania", icon: GithubIcon, length: 72, color: "#783AFF" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/subeen-kalania", icon: LinkedinIcon, length: 130, color: "#4263FF" },
  { name: "Email", href: "mailto:subeenkalania.work@gmail.com", icon: MailIcon, length: 65, color: "#FF72C6" },
  { name: "Resume", href: "/SubeenKalania_Resume.pdf", icon: ResumeIcon, length: 86, color: "#783AFF" },
];

const firstName = "SUBEEN";
const lastName = "KALANIA";

function Navbar() {
  return (
    <nav className="relative z-20 flex justify-between text-paper">
      <Link to="/" className="nv p-6" aria-label="Subeen Kalania, home">
        <span aria-hidden="true">
          <span className="word">
            {firstName.split("").map((letter, i) => (
              <span key={i} className="ltr" style={{ "--i": i }}>
                {letter}
              </span>
            ))}
          </span>
          <span className="word">
            {lastName.split("").map((letter, i) => (
              <span key={i} className="ltr" style={{ "--i": firstName.length + i }}>
                {letter}
              </span>
            ))}
          </span>
        </span>
      </Link>
      <div className="flex items-start gap-10 px-10 pb-11">
        {navlinks.map((link, index) => (
          <HangingLink key={link.name} link={link} index={index} />
        ))}
      </div>
    </nav>
  );
}

export default Navbar;