export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  longDescription?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
  id: 1,
  title: "Chess Arena",
  description:
    "Real-time multiplayer chess platform with AI integration and persistent game sessions.",
  image:
    "https://images.unsplash.com/photo-1490383559880-5003a7baa963?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  technologies: ["Node.js", "Express.js", "MongoDB", "WebSockets", "JavaScript","React.js","Stockfish"],
  longDescription:
    "Developed a full-stack real-time multiplayer chess application using Node.js, Express, MongoDB, and WebSockets. Implemented authenticated user sessions and persistent game-state recovery, allowing players to reconnect without losing progress. Integrated the Stockfish engine (depth up to 20) to enable AI gameplay and advanced move analysis. Designed backend logic to handle concurrent matches efficiently while maintaining low-latency move synchronization.",
  liveUrl: "https://prismatic-lamington-297b85.netlify.app/",
  featured: true,
},

  {
    id: 2,
    title: "Object Assault",
    description: "Object Assault is a fully playable 3D Unreal Engine project game level built to transform core programming and physics concepts into real, working gameplay systems.",
    image:
      "https://media.fab.com/image_previews/gallery_images/a036a393-bde0-479b-8e01-afe3428c9886/5684fb3b-6262-42be-8cea-6f47f6b1408d.jpg",
    technologies: ["Unreal Engine 5","Visual Studio 2022","C++","Git","Epic Games Fab"],
    longDescription:
      "Object Assault is a fully playable 3D Unreal Engine project built to transform core programming and physics concepts into real, working gameplay systems. Developed during December 2025 – January 2026, this project focused on translating theoretical C++ knowledge into practical system implementation inside Unreal Engine.",
    liveUrl: "https://www.linkedin.com/posts/ashish-kumar-gupta-linked-in_gamedevelopment-unrealengine-cplusplus-activity-7416068977216401408-LRLq?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEnrJ1ABFBj3x3dYQJcezqaHMLExn9AG8xI",
    githubUrl: "https://github.com/iashu-777/ObjectAssault",
    featured: true,
  },
  {
    id: 3,
    title: "Dungeon Escape",
    description:
      "Puzzle-based Unreal Engine level where players solve item-placement challenges to escape a dungeon, built using C++ with structured interaction and trigger-based mechanics.",
    image:
      "https://media.fab.com/image_previews/gallery_images/e29a62e2-6e0c-4660-a277-e3dd2fbecf6a/aa35b278-7240-4cf5-af99-83f37a6e1f41.jpg",
    technologies: ["Unreal Engine 5","Visual Studio 2022","C++","Git","Epic Games Fab"],
    longDescription:
      "Dungeon Escape is a 3D puzzle level developed in Unreal Engine using C++. Players explore the environment, collect items, and place them correctly to unlock progression. The project includes trigger-based pressure plates, structured player interaction systems, collectible mechanics, and atmospheric lighting design. Gameplay logic was built using arrays and OOP principles to ensure clean, condition-based interactions. Through debugging interaction issues and visibility states, I strengthened my understanding of real-time systems, C++ architecture, and object-oriented design inside a working game environment.",
    liveUrl: "https://www.linkedin.com/posts/ashish-kumar-gupta-linked-in_gamedevelopment-unrealengine-cplusplus-activity-7427730698125430784-HL0O?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEnrJ1ABFBj3x3dYQJcezqaHMLExn9AG8xI",
  },
    {
    id: 4,
    title: "Battle Blaster",
    description:
"A 3D tank combat game built in Unreal Engine using C++, featuring AI-driven enemy towers, projectile combat, reusable gameplay systems, and polished visual feedback.",
    image:
      "https://media.fab.com/image_previews/gallery_images/e5c4365c-3639-43da-bfc7-2d9360b92d62/5096d3d4-d510-4aa4-9160-0e000367f245.jpg",
    
  technologies: [
    "Unreal Engine 5",
    "Visual Studio 2022",
    "C++",
    "Blueprints",
    "Git",
    "Niagara"
  ],
    longDescription:
  "Battle Blaster is a 3D tank combat game developed in Unreal Engine 5 using C++ and Blueprints. Players control a tank to engage AI-powered enemy towers through a complete combat system featuring turret aiming, projectile firing, health and damage mechanics, destruction effects, and game state management. The project implements modular gameplay architecture using object-oriented programming, reusable health components, timers for enemy attack behavior, cursor-based line tracing, turret interpolation for smooth targeting, and Game Instance for state handling. Visual feedback was enhanced using Niagara particle effects, camera shake, and UI integration. Throughout development, debugging gameplay issues such as projectile targeting and interaction logic strengthened my understanding of scalable gameplay systems, real-time debugging, and Unreal Engine's C++ architecture.",
    liveUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7441876497700827137/",
  },
    {
    id: 5,
    title: "Shooter Sam",
    description:
      "AI-powered third-person shooter built in Unreal Engine 5 using C++, featuring enemy AI, combat mechanics, animation systems, Niagara VFX, and gameplay programming.",
    image:
      "https://media.fab.com/image_previews/gallery_images/f027c214-f9f1-4b42-8bf4-b115bf4744c9/4a75e699-18c2-4250-b3e3-7df991e5642b.jpg",
    technologies: [ "Unreal Engine 5",
    "Visual Studio 2022",
    "C++",
    "Behavior Trees",
    "Blackboards",
    "Niagara",
    "Git"],
    longDescription:
"Shooter Sam is an AI-powered third-person shooter developed in Unreal Engine 5 using C++. The project features intelligent enemy AI built with Behavior Trees and Blackboards, implementing patrol, chase, investigate, and return behaviors using Line of Sight detection. Core gameplay systems include bullet line-trace shooting, health and damage mechanics, Animation Blueprints, Blend Spaces, and HUD integration. Niagara VFX and Sound Cues were used to enhance visual and audio feedback, while gameplay logic was designed using object-oriented programming principles and modular C++ architecture. The project also involved debugging packaged builds, shader cooking, and optimization workflows to deliver a polished gameplay experience.",
    liveUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7464697223080067072/",
  },
  // {
  //   id: 4,
  //   title: "HealthCare+",
  //   description:
  //     "A comprehensive healthcare patient management system with appointment booking.",
  //   image:
  //     "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
  //   technologies: ["Next.js", "React", "Node.js", "MongoDB"],
  //   longDescription:
  //     "HealthCare+ is a full-featured healthcare management system that streamlines the patient experience. It includes features for appointment booking, management, and SMS notifications. The platform helps both patients and healthcare providers manage their schedules efficiently.",
  //   liveUrl: "https://master--healthcareplus12.netlify.app/",
  //   githubUrl: "https://github.com/sahil-1610/HealthCarePlus",
  // },

  // {
  //   id: 5,
  //   title: "Music School",
  //   description:
  //     "A modern music school website built with Next.js and TypeScript.",
  //   image:
  //     "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop",
  //   technologies: ["Next.js", "TypeScript", "Acertinity UI"],
  //   longDescription:
  //     "A beautifully designed music school website that showcases courses, instructors, and facilities. Built with Next.js and TypeScript, featuring a modern UI powered by Acertinity UI components.",
  //   liveUrl: "https://music-school-nine.vercel.app/",
  //   githubUrl: "https://github.com/sahil-1610/MusicSchool",
  // },

  // {
  //   id: 6,
  //   title: "Blog Website",
  //   description:
  //     "A full-featured blog platform using Appwrite backend and React.js frontend.",
  //   image:
  //     "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop",
  //   technologies: ["React", "Vite", "Tailwind CSS", "Appwrite"],
  //   longDescription:
  //     "A modern blog platform that combines the power of Appwrite as a backend service with React.js and Vite for the frontend. The website features a clean, responsive design implemented with Tailwind CSS, making it both beautiful and functional.",
  //   githubUrl: "https://github.com/sahil-1610/AppwriteBlogWebsite",
  //   liveUrl: "https://sahiltiwariblog.netlify.app/",
  // },
  // {
  //   id: 7,
  //   title: "PlayTube",
  //   description: "A Youtube like Platform.",
  //   image:
  //     "https://images.unsplash.com/photo-1717295248494-937c3a5655b1?q=80&w=2128&auto=format&fit=crop",
  //   technologies: ["React", "Node.js", "MongoDB"],
  //   longDescription:
  //     "PlayTube is an innovative project combining the functionality of a video hosting platform like YouTube with micro-blogging features similar to Twitter. Built on a robust tech stack including Node.js, Express.js, React.js, and MongoDB, this platform offers a seamless user experience with modern features.",
  //   liveUrl: "https://play-tube-ten.vercel.app/",
  //   githubUrl: "https://github.com/sahil-1610/PlayTube",
  // },
  // {
  //   id: 8,
  //   title: "AI QUIZ",
  //   description: "An AI Pdf to Quiz Generator.",
  //   image:
  //     "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=2070&auto=format&fit=crop",
  //   technologies: ["Next.js", "Vercel", "Gemini"],
  //   longDescription:
  //     "Upload a PDF to generate an interactive quiz based on its content using the AI SDK and Google's Gemini Pro.",
  //   liveUrl: "https://ai-pdf-to-quiz-generator.vercel.app/",
  //   githubUrl: "https://github.com/sahil-1610/ai-pdf-to-quiz-generator",
  // },
];
