// Top projects shown on the Work page.
// shape = lines drawn as dots. Each point is [x, y] as a percent of the square.
export const projects = [
  {
    label: "FareTrack",
    title: "FareTrack",
    text: "A flight price tracker built with React, Vite and Tailwind.",
    meta: "",
    links: [{ label: "View code", href: "https://github.com/SubeenKalania/FareTrack-web" }],
    shape: [
      [[50,8],[55,16],[55,38],[92,60],[92,68],[55,56],[55,76],[66,86],[66,92],[50,87],[34,92],[34,86],[45,76],[45,56],[8,68],[8,60],[45,38],[45,16],[50,8]],
    ],
  },
  {
    label: "Road Ready VR",
    title: "Road Ready VR",
    text: "A VR driving simulator for beginner and anxious drivers on Meta Quest. I work across UI and UX, interactive features and creative direction.",
    meta: "META QUEST / VERSION 2.5",
    links: [{ label: "View on Meta", href: "https://vr.meta.me/s/1Q2hxxseqsEP2EE" }],
    shape: [
      [[8,90],[40,15]],
      [[92,90],[60,15]],
      [[50,88],[50,72]],
      [[50,58],[50,46]],
      [[50,35],[50,27]],
      [[8,15],[92,15]],
    ],
  },
  {
    label: "AR Astronomy",
    title: "AR Astronomy",
    text: "An augmented reality astronomy app for Android.",
    meta: "ANDROID / AR",
    links: [{ label: "View code", href: "https://github.com/SubeenKalania/ARAstronomyApp" }],
    shape: [
      [[67,50],[66.6,53.8],[65.3,57.4],[63.3,60.6],[60.6,63.3],[57.4,65.3],[53.8,66.6],[50,67],[46.2,66.6],[42.6,65.3],[39.4,63.3],[36.7,60.6],[34.7,57.4],[33.4,53.8],[33,50],[33.4,46.2],[34.7,42.6],[36.7,39.4],[39.4,36.7],[42.6,34.7],[46.2,33.4],[50,33],[53.8,33.4],[57.4,34.7],[60.6,36.7],[63.3,39.4],[65.3,42.6],[66.6,46.2],[67,50]],
      [[88.9,34.3],[89.2,35.3],[89,36.6],[88.5,37.9],[87.6,39.4],[86.3,40.9],[84.7,42.6],[82.7,44.3],[80.4,46.1],[77.9,47.9],[75.1,49.7],[72,51.6],[68.7,53.4],[65.2,55.2],[61.6,56.9],[57.9,58.6],[54.1,60.2],[50.3,61.7],[46.4,63.1],[42.6,64.3],[38.9,65.4],[35.3,66.4],[31.8,67.2],[28.5,67.9],[25.4,68.3],[22.5,68.6],[19.9,68.7],[17.6,68.7],[15.6,68.4],[13.9,68],[12.6,67.4],[11.6,66.7],[11.1,65.7],[10.8,64.7],[11,63.4],[11.5,62.1],[12.4,60.6],[13.7,59.1],[15.3,57.4],[17.3,55.7],[19.6,53.9],[22.1,52.1],[24.9,50.3],[28,48.4],[31.3,46.6]],
      [[61.1,34.6],[64.7,33.6],[68.2,32.8],[71.5,32.1],[74.6,31.7],[77.5,31.4],[80.1,31.3],[82.4,31.3],[84.4,31.6],[86.1,32],[87.4,32.6],[88.4,33.3],[88.9,34.3]],
    ],
  },
  {
    label: "This portfolio",
    title: "This portfolio",
    text: "A site built in React and Tailwind, with fireflies to catch.",
    meta: "",
    links: [
      { label: "Live site", href: "https://subeenkalania.vercel.app" },
      { label: "View code", href: "https://github.com/SubeenKalania/Portfolio" },
    ],
    shape: [
      [[10,18],[90,18],[90,80],[10,80],[10,18]],
      [[10,32],[90,32]],
      [[38,46],[26,56],[38,66]],
      [[62,46],[74,56],[62,66]],
    ],
  },
];

// Shown before any project is selected.
export const intro = {
  title: "Top projects",
  text: "A flight tracker, a VR game, an AR app and this portfolio. There is more, but these are the ones I would show first.",
  meta: "",
};
