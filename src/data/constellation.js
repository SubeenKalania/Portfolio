// Stars in "The constellation" on the Work page.
// kind decides which filter chip lights the star. href is empty for studio work.
const git = "https://github.com/SubeenKalania/";

const repo = (name, kind, text) => ({ name, kind, text, href: git + name });
const studio = (name, text) => ({ name, kind: "Games", text, href: "" });

export const stars = [
  repo("AI-ImageGenerator", "AI", "A text to image tool that uses Hugging Face."),
  repo("ARAstronomyApp", "XR", "An augmented reality astronomy app for Android."),
  repo("VoiceCalculator", "", "A calculator you can use by touch or by voice."),
  repo("TravelWebsite", "Web", "A travel website built in JavaScript."),
  repo("Dr.Dead", "Games", "A 2D endless runner made in Unity."),
  repo("Cafe-Website", "Web", "A cafe website built with a team, in PHP."),
  repo("Face-Recognition", "AI", "A face recognition attendance system in Python and OpenCV."),
  repo("Lume", "", "A sticky notes app built in Flutter."),
  repo("React_JS_Projects", "Web", "A collection of small React JS projects."),
  studio("Still Alive VR", "Fake Souls. UI and UX systems and interactive features."),
  studio("Seeker VR", "Fake Souls. UI and UX systems and interactive features."),
  studio("BrainTease", "Android game. Database functionality, UI development and core integrations."),
];

export const filters = ["All", "Web", "AI", "XR", "Games"];
