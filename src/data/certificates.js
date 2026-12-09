import testing from "../assets/certs/testing.jpg";
import speaking from "../assets/certs/speaking.jpg";
import agile from "../assets/certs/agile.jpg";
import java from "../assets/certs/java.jpg";
import cpp from "../assets/certs/cpp.jpg";
import softeng from "../assets/certs/softeng.jpg";
import seo from "../assets/certs/seo.jpg";
import digital from "../assets/certs/digital.jpg";
import social from "../assets/certs/social.jpg";

// One entry per certificate. color cycles through the neon palette.
const list = [
  {
    label: "Software Testing",
    title: "Software Testing Foundations: Testing throughout the SDLC",
    year: "MAR 24, 2025",
    desc: "A LinkedIn course on how testing fits into every stage of the software development life cycle.",
    img: testing,
  },
  {
    label: "Public Speaking",
    title: "Public Speaking Foundations",
    year: "MAR 24, 2025",
    desc: "A LinkedIn course on the foundations of public speaking.",
    img: speaking,
  },
  {
    label: "Agile",
    title: "Agile at Work: Building Your Agile Team (2015)",
    year: "MAY 18, 2025",
    desc: "A LinkedIn course on building an agile team, worth one PDU from the Project Management Institute.",
    img: agile,
  },
  {
    label: "Java",
    title: "Java Certification Course",
    year: "JAN 2022",
    desc: "A Programming Hub course on Java programming.",
    img: java,
  },
  {
    label: "C++",
    title: "C++ Certification Course",
    year: "JAN 2022",
    desc: "A Programming Hub course on C++ programming.",
    img: cpp,
  },
  {
    label: "Software Eng.",
    title: "Software Engineering Certification Course",
    year: "FEB 2022",
    desc: "A Programming Hub course on software engineering.",
    img: softeng,
  },
  {
    label: "SEO",
    title: "SEO Certification Course",
    year: "JAN 2022",
    desc: "A Programming Hub course on search engine optimization.",
    img: seo,
  },
  {
    label: "Digital Marketing",
    title: "Digital Marketing Certification Course",
    year: "JAN 2022",
    desc: "A Programming Hub course on digital marketing.",
    img: digital,
  },
  {
    label: "Social Media",
    title: "Social Media Marketing Certification Course",
    year: "JAN 2022",
    desc: "A Programming Hub course on social media marketing.",
    img: social,
  },
];

const palette = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

export const certificates = list.map((item, i) => ({
  ...item,
  color: palette[i % 4],
}));
