import React from "react";

export default function About() {
  const codingExperiences = [
    {
      title: "ARRAIT MEMBER - INTEL UNSRI",
      description:
        "Actively contributed to the development of academic and research-driven web applications, specifically focusing on the engineering of the PROTEIN web projects. Gained comprehensive experience by exploring UI/UX design methodologies to create user-centric wireframes, while independently developing responsive web interfaces and core frontend components to ensure a seamless user experience.",
      period: "Feb 2025 - Dec 2025",
    },

    {
      title: "GDGOC - Mobile Development Member",
      description:
        "Actively engaged in mastering the fundamentals of mobile application development using the Dart programming language and Flutter framework. Gained hands-on experience by building responsive user interface components, understanding mobile software architectures, and implementing clean code practices to develop independent, end-to-end mobile application.",
      period: "Dec 2025 - Present",
    },
   
     {
      title: "RPL Project - Solo Front End",
      description:
        "Independently built and maintained the entire front-end architecture for an RPL project, delivering a responsive and intuitive user interface. Demonstrated strong technical self-reliance and engineering capabilities, resulting in a successful software deployment and a co-authored research publication in a SINTA 4 Certified Journal.",
      period: "Oct 2025 - Dec 2025",
    },
  ];

  const literatureExperiences = [
    {
      title: "Head of Antologi Departement",
      description:
      "Handled multiple event projects, coordinating with the CEO, department heads, and participants to ensure smooth execution. Managed hiring and onboarding of junior team members, providing guidance and support. Led the team to complete tasks efficiently and achieve set goals.",
      period: "2022 - 2024",
    },

    {
      title: "Head of the Indonesian Language Division",
      description:
        "Managed events, scouted talent, and conducted mentoring sessions. Oversaw team activities to ensure goals were achieved efficiently.",
      period: "2023 - 2024",
    },

      {
      title: "Editor at Several Indie Publisher",
      description:
        "Edited and revised content to meet publication standards, collaborating with authors and design teams. Proofread manuscripts for grammar and narrative consistency, offering feedback to improve overall quality. Edited and revised content to meet publication standards, collaborating with authors and design teams. Proofread manuscripts for grammar and narrative consistency, offering feedback to improve overall quality.",
      period: "2021 - 2024",
    },

    {
      title: "PJ Event at Several Indie Publisher",
      description:
        "Organized and managed literary events and workshops, coordinating closely with participants, authors, and the organizing team to ensure everything ran smoothly.",
      period: "2021 - 2023",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f0f4ff] px-6 md:px-16 pt-16 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center animate-fadeZoom"> About Me </h1>
      <p className="text-gray-700 mb-12 text-justify max-w-3xl animate-fadeZoom opacity-0" style={{ textIndent: '2rem', animationDelay: '0.1s' }}
      >
        Here's a little about me. I've had some experiences that helped me grow in both creative and technical fields.  
        I started exploring coding a while back, trying to build small apps and learning how to make interfaces that are both functional and visually appealing.  
        Alongside that, I've been involved in the world of literature like reading, writing, and promoting literacy that taught me discipline, attention to detail, and how to communicate ideas clearly.  
        These experiences together shaped the way I approach problems, learn new skills, and create things that are meaningful and enjoyable.  
        Check them out below!
      </p>

      <div className="flex flex-col md:flex-row gap-10 max-w-6xl w-full">
        <div className="flex-1 flex flex-col gap-6">
          {codingExperiences.map((exp, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow animate-fadeZoom opacity-0"
              style={{ animationDelay: `${(idx + 2) * 0.15}s` }}
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {exp.title}
              </h2>
              <p className="text-gray-700 mb-1">{exp.description}</p>
              <span className="text-gray-500 text-sm">{exp.period}</span>
            </div>
          ))}
        </div>

        <div className="flex-1 flex flex-col gap-6">
          {literatureExperiences.map((exp, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow animate-fadeZoom opacity-0"
              style={{ animationDelay: `${(idx + 3) * 0.15}s` }}
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {exp.title}
              </h2>
              <p className="text-gray-700 mb-1">{exp.description}</p>
              <span className="text-gray-500 text-sm">{exp.period}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}