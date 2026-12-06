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
import HangingLink from "./HangingLink";

const navlinks = [
  { name: "Home", to: "/", icon: HomeIcon, length: 90, color: "#FF72C6" },
  { name: "Work", to: "/work", icon: WorkIcon, length: 140, color: "#783AFF" },
  { name: "Journey", to: "/journey", icon: JourneyIcon, length: 85, color: "#4263FF" },
  { name: "LeetCode", href: "https://leetcode.com/u/2tuwIbxVUd/", icon: LeetCodeIcon, length: 120, color: "#FF72C6" },
  { name: "GitHub", href: "https://github.com/SubeenKalania", icon: GithubIcon, length: 72, color: "#783AFF" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/subeen-kalania", icon: LinkedinIcon, length: 130, color: "#4263FF" },
  { name: "Email", href: "mailto:subeenkalania.work@gmail.com", icon: MailIcon, length: 65, color: "#FF72C6" },
  { name: "Resume", href: "#", icon: ResumeIcon, length: 86, color: "#783AFF" },
];

function Navbar() {
  return (
    <nav className="relative z-20 flex justify-between text-paper">
      <p
        className="p-6"
        style={{ filter: `drop-shadow(0 0 4px #FF72C6) drop-shadow(0 0 18px #FF72C6)` }}
      >
        Subeen Kalania
      </p>
      <div className="flex items-start gap-10 px-10 pb-11">
        {navlinks.map((link, index) => (
          <HangingLink key={link.name} link={link} index={index} />
        ))}
      </div>
    </nav>
  );
}

export default Navbar;