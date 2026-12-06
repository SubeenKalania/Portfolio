import { FaHome, FaGithub, FaBriefcase, FaRoute,FaLinkedin, FaEnvelope, FaFileAlt} from "react-icons/fa";
import{SiLeetcode} from "react-icons/si";




const navlinks = [
  { name: "Home", href: "#", icon: FaHome, length: 34 },
  { name: "Work", href: "#", icon: FaBriefcase, length: 78 },
  { name: "Journey", href: "#", icon: FaRoute, length: 50 },
  { name: "LeetCode", href: "https://leetcode.com/u/2tuwIbxVUd/",icon:SiLeetcode, length: 96 },
  { name: "GitHub", href: "https://github.com/SubeenKalania", icon: FaGithub, length: 42 },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/subeen-kalania", icon: FaLinkedin, length: 70 },
  { name: "Email", href: "mailto:subeenkalania.work@gmail.com", icon: FaEnvelope, length: 26 },
  { name: "Resume", href: "#", icon: FaFileAlt, length: 86 },
];






function Navbar(){
    return (
      <>
        <nav className="flex justify-between items-center p-6 ">
          <p>Subeen Kalania</p>
          <div className="flex gap-6">
            {
              navlinks.map((link)=>(
                <p key={link.name} title={link.name}><link.icon /></p>
              ))}  
          </div>
        </nav>
      </>
    );
}

export default Navbar; 