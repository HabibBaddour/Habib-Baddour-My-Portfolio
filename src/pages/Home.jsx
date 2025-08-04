import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import profileImage from '../assets/Picsart_25-08-01_19-50-33-747.png'

const Home = () => {
  const [currentText, setCurrentText] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [displayedName, setDisplayedName] = useState('')
  const [nameIndex, setNameIndex] = useState(0)

  const texts = [
    "Frontend Developer",
    "React Specialist", 
    "UI/UX Designer",
    "JavaScript Expert",
    "TypeScript Developer",
    "Next.js Developer",
    "Tailwind CSS Expert",
    "Problem Solver"
  ]

  const descriptions = [
    "Passionate about creating beautiful, functional, and user-friendly web experiences. I love turning ideas into reality through code and design.",
    "Specialized in building modern, responsive React applications with clean code and optimal performance. Crafting seamless user experiences with the latest technologies.",
    "Focused on creating intuitive and visually stunning user interfaces. Combining aesthetics with functionality to deliver exceptional user experiences.",
    "Expert in JavaScript development, creating dynamic and interactive web applications. Building robust solutions with modern ES6+ features and best practices.",
    "Developing type-safe applications with TypeScript for better code quality and maintainability. Ensuring scalable and reliable frontend architecture.",
    "Building full-stack applications with Next.js for optimal performance and SEO. Creating fast, scalable web applications with modern development practices.",
    "Mastering Tailwind CSS to create beautiful, responsive designs efficiently. Building consistent and maintainable UI components with utility-first CSS.",
    "Solving complex problems with innovative solutions. Turning challenges into opportunities through creative thinking and technical expertise."
  ]



  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [texts.length])

  // Letter-by-letter animation for name
  useEffect(() => {
    const name = "Habib Baddour"
    if (nameIndex < name.length) {
      const timer = setTimeout(() => {
        setDisplayedName(name.slice(0, nameIndex + 1))
        setNameIndex(nameIndex + 1)
      }, 150) // Speed of letter appearance
      return () => clearTimeout(timer)
    }
  }, [nameIndex])



  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden pb-0">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-teal-900/20 animate-pulse"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-400/20 rotate-45 animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-teal-400/20 rotate-12 animate-float animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 border border-cyan-400/20 rotate-90 animate-float animation-delay-4000"></div>
        

      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Profile Image with enhanced effects */}
          <div className="mt-4 mb-8 flex justify-center">
                          <div className="relative group">
                {/* Outer circle - rotates left to right */}
                <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 p-2 animate-spin-slow relative overflow-hidden">
                {/* Gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-cyan-500/30 rounded-full"></div>
                
                                  {/* Middle circle - rotates right to left */}
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 p-2 animate-spin-slow-reverse relative overflow-hidden">
                    {/* Inner circle with the image */}
                    <div 
                      className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center relative z-10 overflow-hidden group-hover:scale-105 transition-transform duration-500 cursor-pointer hover:shadow-2xl hover:shadow-blue-500/25"
                    >
                      <img 
                        src={profileImage} 
                        alt="Habib Baddour" 
                        className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-700 pointer-events-none"
                      />
                    </div>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-teal-500 to-cyan-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
                </div>
                

                

              </div>
            </div>
          </div>

          {/* Name with enhanced gradient */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6">
            Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x">{displayedName}</span>
          </h1>

          {/* Animated Text with enhanced styling */}
          <div className="h-12 sm:h-16 flex items-center justify-center mb-6">
            <span className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-300">
              I'm a{' '}
              <span className="text-blue-400 font-semibold relative inline-block">
                {texts[currentText]}
              </span>
            </span>
          </div>

          {/* Dynamic Description with enhanced typography */}
          <div className="h-16 sm:h-20 flex items-center justify-center mb-12">
            <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed transition-all duration-500 ease-in-out">
              {descriptions[currentText]}
            </p>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/projects"
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </Link>
            
            <Link
              to="/contact"
              className="group px-8 py-4 border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 hover:scale-105 relative overflow-hidden"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </Link>
          </div>

          {/* Enhanced Social Links */}
          <div className="mt-16 mb-8 flex justify-center space-x-6">
            {[
              { 
                icon: (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4C2.89 4 2 4.89 2 6V18C2 19.11 2.89 20 4 20H20C21.11 20 22 19.11 22 18V6C22 4.89 21.11 4 20 4M20 8L12 13L4 8V6L12 11L20 6V8Z"/>
                  </svg>
                ), 
                label: "Email", 
                href: "mailto:habib.baddour@example.com" 
              },
              { 
                icon: (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                ), 
                label: "LinkedIn", 
                href: "https://linkedin.com/in/habibbaddour" 
              },
              { 
                icon: (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.47C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.65C10.29 7.41 11.15 7.29 12 7.29C12.85 7.29 13.71 7.41 14.5 7.65C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.47C18.38 15.31 16.04 16.17 13.82 16.42C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/>
                  </svg>
                ), 
                label: "GitHub", 
                href: "https://github.com/habibbaddour" 
              },
              { 
                icon: (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10C2.38 10 2.38 10 2.38 10.03C2.38 12.11 3.86 13.85 5.82 14.24C5.46 14.34 5.08 14.39 4.69 14.39C4.42 14.39 4.15 14.36 3.89 14.31C4.43 16 6 17.26 7.89 17.29C6.43 18.45 4.58 19.13 2.56 19.13C2.22 19.13 1.88 19.11 1.54 19.07C3.44 20.29 5.7 21 8.12 21C16 21 20.33 14.46 20.33 8.79C20.33 8.6 20.33 8.42 20.32 8.23C21.16 7.63 21.88 6.87 22.46 6Z"/>
                  </svg>
                ), 
                label: "Twitter", 
                href: "https://twitter.com/habibbaddour" 
              }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 relative overflow-hidden"
                title={social.label}
              >
                <span className="text-gray-300 group-hover:text-white group-hover:animate-bounce relative z-10">{social.icon}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg"></div>
              </a>
            ))}
          </div>
        </div>
      </div>


    </div>
  )
}

export default Home 