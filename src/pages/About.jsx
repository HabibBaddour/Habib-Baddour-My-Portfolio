import { useState, useEffect } from 'react'
import { FaReact, FaPalette, FaMobile, FaBolt, FaGraduationCap, FaBriefcase } from 'react-icons/fa'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [flippedCards, setFlippedCards] = useState({})

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const experiences = [
    {
      year: "2024 - Current",
      title: "Full Stack Developer",
      company: "Freelance",
      description: "Building complete web applications from concept to deployment, specializing in React, Node.js, and modern web technologies."
    },
    {
      year: "2023 - 2024",
      title: "Frontend Developer",
      company: "Digital Solutions Agency",
      description: "Developed responsive web applications and e-commerce platforms using React, TypeScript, and Tailwind CSS."
    },
    {
      year: "2022 - 2023",
      title: "Web Developer",
      company: "Creative Studio",
      description: "Created custom websites and web applications for clients, focusing on user experience and modern design principles."
    }
  ]

  const education = [
    {
      year: "2015 - 2023",
      degree: "Bachelor of Computer and Automation Engineering",
      school: "Damascus University",
      description: "Comprehensive study of computer systems, automation, and engineering principles with focus on software development and system integration."
    },
    {
      year: "2024 - Current",
      degree: "Master of Computer Science",
      school: "Syrian Virtual University (SVU)",
      description: "Advanced studies in computer science with emphasis on modern software development practices, algorithms, and emerging technologies."
    }
  ]

  const handleCardFlip = (index) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            I'm a passionate developer who loves creating digital experiences that make a difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Personal Info */}
          <div className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 relative overflow-hidden">
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-border opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors duration-300">Who I Am</h2>
                <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-gray-200 transition-colors duration-300">
                I'm a dedicated frontend developer with a passion for creating beautiful, 
                functional, and user-friendly web applications. With several years of experience 
                in the industry, I've worked on various projects ranging from small business 
                websites to complex enterprise applications.
              </p>
                <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-gray-200 transition-colors duration-300">
                  My journey in web development began with curiosity and has evolved into a 
                deep love for clean code, intuitive design, and seamless user experiences. 
                I believe that great software should not only work flawlessly but also bring 
                joy to its users.
              </p>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                When I'm not coding, you can find me exploring new technologies, contributing 
                to open-source projects, or sharing knowledge with the developer community.
              </p>
              </div>
            </div>

            {/* Personal Details */}
            <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-teal-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 relative overflow-hidden">
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-border opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-6 group-hover:text-teal-400 transition-colors duration-300">Personal Details</h3>
              <div className="space-y-4">
                {[
                  { label: "Name", value: "Habib Baddour" },
                    { label: "Date of Birth", value: "05/04/1996" },
                    { label: "Location", value: "Damascus, Syria" },
                    { label: "Email", value: "habibbaddour.dev@gmail.com" },
                  { label: "Availability", value: "Open to opportunities" }
                ].map((detail, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-slate-700/50 group-hover:border-slate-600/50 transition-colors duration-300">
                      <span className="text-gray-400 font-medium group-hover:text-gray-300 transition-colors duration-300">{detail.label}</span>
                      <span className="text-white group-hover:text-teal-300 transition-colors duration-300">{detail.value}</span>
                  </div>
                ))}
                </div>
              </div>
            </div>
          </div>

          {/* Experience & Education */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {/* Experience */}
             <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 relative overflow-hidden">
               {/* Gradient overlay on hover */}
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               
               {/* Animated border effect */}
               <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-border opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
               
               <div className="relative z-10">
                 <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 group-hover:text-blue-400 transition-colors duration-300">
                   <FaBriefcase className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                   Experience
                 </h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                     <div key={index} className="relative pl-8 border-l-2 border-blue-500 group-hover:border-blue-400 transition-colors duration-300">
                       <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="mb-2">
                         <span className="text-blue-400 text-sm font-medium group-hover:text-blue-300 transition-colors duration-300">{exp.year}</span>
                    </div>
                       <h4 className="text-white font-semibold text-lg group-hover:text-blue-100 transition-colors duration-300">{exp.title}</h4>
                       <p className="text-blue-300 font-medium group-hover:text-blue-200 transition-colors duration-300">{exp.company}</p>
                       <p className="text-gray-400 mt-2 group-hover:text-gray-300 transition-colors duration-300">{exp.description}</p>
                  </div>
                ))}
                 </div>
              </div>
            </div>

            {/* Education */}
             <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-teal-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 relative overflow-hidden">
               {/* Gradient overlay on hover */}
               <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               
               {/* Animated border effect */}
               <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-border opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
               
               <div className="relative z-10">
                 <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 group-hover:text-teal-400 transition-colors duration-300">
                   <FaGraduationCap className="text-teal-400 group-hover:scale-110 transition-transform duration-300" />
                   Education
                 </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                     <div key={index} className="relative pl-8 border-l-2 border-teal-500 group-hover:border-teal-400 transition-colors duration-300">
                       <div className="absolute -left-2 top-0 w-4 h-4 bg-teal-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="mb-2">
                         <span className="text-teal-400 text-sm font-medium group-hover:text-teal-300 transition-colors duration-300">{edu.year}</span>
                    </div>
                       <h4 className="text-white font-semibold text-lg group-hover:text-teal-100 transition-colors duration-300">{edu.degree}</h4>
                       <p className="text-teal-300 font-medium group-hover:text-teal-200 transition-colors duration-300">{edu.school}</p>
                       <p className="text-gray-400 mt-2 group-hover:text-gray-300 transition-colors duration-300">{edu.description}</p>
                  </div>
                ))}
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Preview */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-8">What I Do Best</h3>
                                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  icon: <FaReact className="text-4xl text-gray-300 group-hover:text-white" />, 
                  title: "React Development", 
                  desc: "Modern UI Development",
                  details: "Building dynamic, interactive user interfaces with React hooks, context API, and modern state management. Creating reusable components and implementing advanced features like lazy loading and code splitting."
                },
                { 
                  icon: <FaPalette className="text-4xl text-gray-300 group-hover:text-white" />, 
                  title: "UI/UX Design", 
                  desc: "Beautiful Interfaces",
                  details: "Designing intuitive user experiences with focus on accessibility, user research, and modern design principles. Creating wireframes, prototypes, and implementing design systems."
                },
                { 
                  icon: <FaMobile className="text-4xl text-gray-300 group-hover:text-white" />, 
                  title: "Responsive Design", 
                  desc: "Mobile First Approach",
                  details: "Developing websites that work seamlessly across all devices and screen sizes. Using CSS Grid, Flexbox, and media queries to create adaptive layouts."
                },
                { 
                  icon: <FaBolt className="text-4xl text-gray-300 group-hover:text-white" />, 
                  title: "Performance", 
                  desc: "Optimized Solutions",
                  details: "Optimizing web applications for speed and efficiency. Implementing lazy loading, code splitting, image optimization, and performance monitoring."
                }
            ].map((skill, index) => (
                <div 
                  key={index} 
                  className="group bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 relative overflow-hidden cursor-pointer perspective-1000 h-64"
                  style={{ transformStyle: 'preserve-3d' }}
                  onClick={() => handleCardFlip(index)}
                >
                  {/* Front of card */}
                  <div 
                    className="absolute inset-0 p-6 flex flex-col justify-center transition-all duration-700"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: flippedCards[index] ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                  >
                    <div className="text-center h-full flex flex-col justify-center">
                      <div className="text-4xl mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">{skill.icon}</div>
                      <h4 className="text-white font-semibold mb-2 group-hover:text-blue-400 transition-colors duration-300">{skill.title}</h4>
                      <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">{skill.desc}</p>
                      <div className="mt-4 text-center">
                        <span className="text-blue-400 text-xs font-medium">Click to learn more</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Back of card */}
                  <div 
                    className="absolute inset-0 p-6 flex flex-col justify-center transition-all duration-700"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: flippedCards[index] ? 'rotateY(0deg)' : 'rotateY(-180deg)'
                    }}
                  >
                    <div className="text-center h-full flex flex-col justify-center">
                      <div className="text-2xl mb-3 text-blue-400">{skill.icon}</div>
                      <h4 className="text-white font-semibold mb-3">{skill.title}</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">{skill.details}</p>
                    </div>
                  </div>
                  
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Animated border effect */}
                  <div className="absolute inset-0 rounded-xl border border-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-border opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About 