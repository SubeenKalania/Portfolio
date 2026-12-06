export { FiGithub as GithubIcon, FiLinkedin as LinkedinIcon } from "react-icons/fi";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

export const HomeIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M3 11l9-8 9 8M5 10v10h14V10" />
  </svg>
);

export const WorkIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V4h8v3" />
  </svg>
);

export const JourneyIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="6" cy="19" r="2" />
    <circle cx="18" cy="5" r="2" />
    <path d="M8 19h8a3.5 3.5 0 000-7H8a3.5 3.5 0 010-7h8" />
  </svg>
);

export const LeetCodeIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M14.8 4.2L6 12.9a1.6 1.6 0 0 0 0 2.3l3.8 3.8a1.6 1.6 0 0 0 2.3 0L15 16.1" />
    <path d="M12 11.5H20.5" />
  </svg>
);

export const MailIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export const ResumeIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6" />
  </svg>
);