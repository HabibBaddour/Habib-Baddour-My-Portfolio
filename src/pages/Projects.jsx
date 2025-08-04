import { useState, useEffect } from 'react'
import { FaShoppingCart, FaClipboardList, FaCloudSun, FaBriefcase, FaChartBar, FaUtensils, FaExternalLinkAlt, FaGithub, FaMusic, FaPlane, FaComments, FaBox, FaGraduationCap, FaUniversity, FaBuilding } from 'react-icons/fa'

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const projects = [
    {
      id: 1,
      title: "JinBox",
      description: "A unique mystery box e-commerce platform where customers can purchase surprise boxes at different price points and sizes. Users don't know exactly what's inside each box, creating an exciting and novel shopping experience. Features include secure payment processing, order tracking system, multiple box categories, and a user-friendly interface that builds anticipation for the unboxing experience.",
      image: <FaBox className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tracking API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      id: 2,
      title: "UptoYou Chat",
      description: "A mental health support chat application designed for people suffering from depression and isolation. UptoYou Chat provides a safe and secure environment where users can connect with others facing similar challenges. Features include secure messaging, therapy exercises, mini-games for mood improvement, and community support tools to help users feel better and less isolated.",
      image: <FaComments className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["React", "Firebase", "Tailwind CSS", "WebRTC", "Socket.io"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      id: 3,
      title: "Travelya",
      description: "A comprehensive tourism web application specialized in Syria tourism services. Travelya connects tourism guide offices with travelers, offering trip packages, tour guides, accommodation, and travel services. Features include service listings, booking system, user reviews, and interactive maps for Syria's tourist destinations.",
      image: <FaPlane className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["React", "JavaScript", "CSS3", "HTML5", "Maps API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 4,
      title: "Habib Baddour | Portfolio",
      description: "A modern, responsive portfolio website built with React and Tailwind CSS. Features include smooth animations, interactive project showcase, contact form, and elegant design. The site demonstrates my skills in frontend development with a focus on user experience and modern web technologies.",
      image: <FaBriefcase className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 5,
      title: "PlayZone",
      description: "A modern music streaming web application inspired by Spotify. Features include music playback, playlist management, user authentication, search functionality, and a responsive design. Built with React and integrated with music APIs for a seamless listening experience.",
      image: <FaMusic className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["React", "JavaScript", "CSS3", "HTML5", "Music API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 6,
      title: "E-Bank",
      description: "A comprehensive banking application with both mobile and web platforms that provides all traditional banking services in a digital format. E-Bank offers complete banking solutions including account management, fund transfers, bill payments, loan applications, investment tracking, and secure transaction processing. Features include biometric authentication, real-time notifications, transaction history, and multi-platform synchronization for seamless banking experience across devices.",
      image: <FaUniversity className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "mobile",
      technologies: ["Flutter", "Dart", "SQL", "PHP", "Laravel"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 7,
      title: "UpToYou",
      description: "A specialized platform for students seeking daily and temporary jobs with competitive wages. The platform matches job opportunities based on student location, available time slots, and their existing skills. Features include job matching algorithm, survey completion for additional income, flexible scheduling, and skill-based job recommendations to help students earn money while balancing their studies.",
      image: <FaGraduationCap className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Geolocation API", "Payment Gateway"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 8,
      title: "Our Company",
      description: "A comprehensive company website built with pure HTML, CSS, and JavaScript as a test project. The website includes all essential sections for a modern company website including homepage, about us, services, portfolio, team, contact form, and responsive design. Features include smooth animations, interactive elements, mobile-first design, and professional layout that demonstrates strong fundamentals in frontend development.",
      image: <FaBuilding className="text-6xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      category: "web",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ]

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile Apps' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Here are some of the projects I've worked on. Each one represents a unique challenge 
            and learning experience.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex justify-center mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-full p-2 border border-slate-700/50">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        {activeFilter === 'all' && (
          <div className={`mb-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Projects</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {projects.filter(p => p.featured).map((project) => (
                <div key={project.id} className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105">
                  <div className="p-8">
                    <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">{project.image}</div>
                    <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <a
                        href={project.liveUrl}
                        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                      >
                        <FaExternalLinkAlt className="text-sm" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="px-6 py-3 border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center gap-2"
                      >
                        <FaGithub className="text-sm" />
                        View Code
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Projects Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {filteredProjects.map((project) => (
            <div key={project.id} className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 flex flex-col h-full">
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">{project.image}</div>
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-slate-700/50 text-gray-400 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.liveUrl}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm font-semibold rounded-lg text-center hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 px-4 py-2 border border-blue-500 text-blue-400 text-sm font-semibold rounded-lg text-center hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <FaGithub className="text-xs" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-4">Interested in working together?</h3>
          <p className="text-gray-400 mb-8">Let's discuss your project and bring your ideas to life.</p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  )
}

export default Projects 