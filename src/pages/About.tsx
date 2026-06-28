import React from "react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { FocusCards } from "@/components/ui/focus-cards";
import {
  User,
  Code,
  Award,
  Target,
  Brain,
  Heart,
  Star,
  Briefcase,
  GraduationCap,
  Wrench,
  Users,
} from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

const About = () => {
  const personalInfo = {
    summary:
      "Engineering student passionate about Software Engineering, competitive programming, and systems-level problem solving. Strong foundation in C++ and Data Structures & Algorithms, with a consistent focus on writing efficient and optimized code.Hands-on experience in Unreal Engine (C++) development, applying real-time logic, performance optimization, and systems thinking to game development projects. Former IBM PBEL AI Intern with practical exposure to applied AI and machine learning algorithms including Naive Bayes. Currently sharpening DSA and competitive programming expertise while building system-oriented and game development projects, aspiring to engineer high-performance and scalable software solutions.",
    experience: [
      {
        title: "IBM PBEL AI Virtual Intern",
        company: "IBM",
        period: "July 2025 - August 2025",
        location: "Remote",
        achievements: [
          "Completed a 4-week project-based AI internship focused on applied machine learning concepts.",
          "Developed a Sentiment Analysis model using the Naive Bayes algorithm to classify textual data as positive or negative.",
          "Performed data preprocessing including text cleaning, tokenization, stop-word removal, and feature extraction using TF-IDF.",
          "Trained and evaluated the model achieving 85% classification accuracy on validation dataset.",
          "Gained hands-on experience with Python, Scikit-Learn, and real-world ML workflow including data preparation, model training, and performance evaluation.",
        ],
      },
    ],
    education: {
      degree: "Bachelor of Technology in Computer Science(Data Science)",
      university: "Dr. A. P. J. Abdul Kalam Technical University",
      location: "Lucknow, Uttar Pradesh",
      graduation: "2027",
      courses: [
        "Data Structures and Algorithms",
        "Competitive Programming",
        "Operating Systems",
        "DBMS",
        "Object Oriented Programming",
        "Mathematics",
        "C++",
        "Unreal Engine",
        "System Design Fundamentals",
        "Web Development",
        "MongoDB",
        "Node.js",
        "React.js",
        "Machine Learning Basics",
        "Artificial Intelligence Fundamentals",
      ],
    },
    certifications: [
      {
        name: "Unreal Engine 5 C++ Game Development",
        issuer: "Udemy",
        year: "2026",
      },
     
      {
        name: "PBEL Equivalent to Virtual Internship AI",
        issuer: "IBM",
        year: "2025",
      },
       {
        name: "Programming in Python",
        issuer: "GUVI HCL",
        year: "2025",
      },
    ],
    skills: {
      soft: [
        "Strong Problem-Solving Ability",
        "Analytical Thinking",
        "Fast Learner",
        "Clear Communication",
        "Self-Learning Mindset",
        "Time Management",
        "Consistency",
        "Team Collaboration",
      ],
      technical: [
        "Data Structures and Algorithms",
        "Competitive Programming",
        "Mathematics",
        "DBMS",
        "Operating Systems",
        "Object-Oriented Programming (OOPS)",
        "Unreal Engine",
        "HTML",
        "CSS",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "MySQL",
        "Git",
        "GitHub",
        "Docker",
        "Netlify",
        "Railway",
        "Visual Studio Code",
        "Visual Studio",
        "Jupyter Notebook",
        "Excel",
      ],
      programming: ["C", "C++", "Python", "JavaScript"],
      ai: [
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "Machine Learning Basics",
        "Artificial Intelligence Fundamentals",
        "Matplotlib",
      ],
    },
  };

  const cards = [
    {
      title: "Forest Adventure",
      src: "https://images.unsplash.com/photo-1771649025416-6186f4da78a5?q=80&w=1971&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    // {
    //   title: "Valley of life",
    //   src: "https://images.unsplash.com/photo-1641736494173-e7d5775121b2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    // },
    // {
    //   title: "behta hi jayega",
    //   src: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=3070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    // },
  ];

  return (
    <Layout title="About">
      <SEO
        title="About Ashish Kumar Gupta | Software Developer & AI Enthusiast"
        description="Learn about Ashish Kumar Gupta, a passionate Software Developer with expertise in AI integration, full-stack development, MERN stack, and scalable web applications. View experience, skills, and education."
        keywords="about Ashish Kumar Gupta, software developer, AI developer, full stack developer, MERN stack, React expert, web developer, computer science"
      />
      <div className="max-w-5xl mx-auto w-full">
        {/* Hero Card Gallery */}
        <div className="mb-8">
          <FocusCards cards={cards} />
        </div>

        <h1 className="section-title mb-6 md:mb-8">
          <User size={20} className="text-primary flex-shrink-0" />
          <span className="text-xl sm:text-2xl md:text-3xl">About Me</span>
        </h1>
        {/* Summary */}
        <div className="mb-12 animate-fade-in">
          <p className="text-lg text-muted-foreground leading-relaxed">
            {personalInfo.summary}
          </p>
        </div>
        {/* Experience */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
            <Briefcase className="text-primary" size={20} />
            Work Experience
          </h2>
          {personalInfo.experience.map((exp, index) => (
            <div key={index} className="mb-6">
              <h3 className="text-lg font-semibold">
                {exp.title} at {exp.company}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {exp.period} | {exp.location}
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Education */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
            <GraduationCap className="text-primary" size={20} />
            Education
          </h2>
          <div className="mb-6">
            <h3 className="text-lg font-semibold">
              {personalInfo.education.degree}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {personalInfo.education.university} |{" "}
              {personalInfo.education.location} |{" "}
              {personalInfo.education.graduation}
            </p>
            <div className="flex flex-wrap gap-2">
              {personalInfo.education.courses.map((course, index) => (
                <span key={index} className="badge">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
        {/* Certifications */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
            <Award className="text-primary" size={20} />
            Certifications
          </h2>
          {personalInfo.certifications.map((cert, index) => (
            <div key={index} className="mb-4">
              <h3 className="font-medium">{cert.name}</h3>
              <p className="text-sm text-muted-foreground">
                {cert.issuer} | {cert.year}
              </p>
            </div>
          ))}
        </div>
        {/* Skills */}
        <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
          <div className="space-y-6">
            {/* Technical Skills */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Code className="text-primary" size={20} />
                Technical Expertise
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    Programming & Frameworks
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.programming.map((skill) => (
                      <span key={skill} className="badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    Tools & Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.technical.map((tool) => (
                      <span key={tool} className="badge">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Soft Skills and AI/ML Skills */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Users className="text-primary" size={20} />
                Professional Skills
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    Soft Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.soft.map((skill) => (
                      <span key={skill} className="badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    AI & Machine Learning
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.ai.map((skill) => (
                      <span key={skill} className="badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
