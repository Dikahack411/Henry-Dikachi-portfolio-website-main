import Image from "next/image";

export default function AboutPage() {
  const experience = [
    {
      company: "Loudmout Inc.",
      position: "Senior Full Stack Developer",
      period: "2024 - Present",
      description:
        "Leading development of enterprise web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.",
    },
    // {
    //   company: "StartupXYZ",
    //   position: "Full Stack Developer",
    //   period: "2020 - 2022",
    //   description:
    //     "Built and maintained multiple web applications. Collaborated with cross-functional teams to deliver high-quality software solutions.",
    // },
    // {
    //   company: "Digital Agency",
    //   position: "Frontend Developer",
    //   period: "2024 - 2025",
    //   description:
    //     "Developed responsive websites and web applications for various clients. Worked with modern frontend frameworks and design systems.",
    // },
  ];

  const education = [
    {
      // degree: "Bachelor of Science in Computer Science",
      school: "GomyCode",
      period: "2024 - 2025",
      description:
        "Graduated with honors. Focused on full stack web development.",
    },
    {
      degree: "Web Development Bootcamp",
      school: "GomyCode Academy",
      period: "2025",
      description:
        "Intensive 6-months program covering full-stack web development technologies.",
    },
  ];

  const interests = [
    "Open Source Contribution",
    "Technical Writing",
    "UI/UX Design",
    "Machine Learning",
    "Blockchain Technology",
    "Photography",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About Me
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              I'm a passionate full-stack developer with over 2 years of
              experience creating digital solutions that make a difference. Let
              me tell you a bit about my journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                My Story
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  I started my journey in web development in 2024, fascinated by
                  the power of the internet to connect people and solve
                  problems. What began as a hobby quickly turned into a passion
                  and then a career.
                </p>
                <p>
                  Over the years, I've worked on projects ranging from small
                  business websites to large-scale enterprise applications. Each
                  project has taught me something new and helped me grow both
                  technically and professionally.
                </p>
                <p>
                  I believe in writing clean, maintainable code and creating
                  user experiences that are both beautiful and functional. I'm
                  always eager to learn new technologies and stay up-to-date
                  with industry best practices.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
                <div className="relative w-full h-full bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">
                      <img
                        src="2g.jpg"
                        alt="Profile"
                        className="rounded-full w-40 h-40 object-cover"
                      />
                    </div>
                    <p className="text-red-600 dark:text-red-400 font-medium">
                      Profile Photo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Professional Experience
          </h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {job.position}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {job.company}
                    </p>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400 text-sm mt-2 md:mt-0">
                    {job.period}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {edu.degree}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                  {edu.school}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                  {edu.period}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Interests & Hobbies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {interests.map((interest, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {interest}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
