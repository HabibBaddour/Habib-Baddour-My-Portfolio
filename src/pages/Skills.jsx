import { useState, useEffect } from 'react'
import { FaPalette, FaCogs, FaTools, FaHandshake, FaChartBar, FaBrain, FaCode, FaDatabase, FaCloud, FaLaptopCode, FaRocket, FaLightbulb, FaBriefcase, FaTrophy, FaStar } from 'react-icons/fa'

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState('frontend')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const skillCategories = [
    {
      id: 'frontend',
      name: 'Frontend Development',
      icon: <FaPalette className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      skills: [
        { name: 'React', level: 90, color: 'from-blue-500 to-teal-500' },
        { name: 'JavaScript', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'TypeScript', level: 80, color: 'from-blue-500 to-teal-500' },
        { name: 'HTML/CSS', level: 95, color: 'from-blue-500 to-teal-500' },
        { name: 'Tailwind CSS', level: 88, color: 'from-blue-500 to-teal-500' },
        { name: 'Next.js', level: 75, color: 'from-blue-500 to-teal-500' }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Development',
      icon: <FaCogs className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      skills: [
        { name: 'Node.js', level: 80, color: 'from-blue-500 to-teal-500' },
        { name: 'Express.js', level: 75, color: 'from-blue-500 to-teal-500' },
        { name: 'MongoDB', level: 70, color: 'from-blue-500 to-teal-500' },
        { name: 'PostgreSQL', level: 65, color: 'from-blue-500 to-teal-500' },
        { name: 'REST APIs', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'GraphQL', level: 60, color: 'from-blue-500 to-teal-500' }
      ]
    },
    {
      id: 'data',
      name: 'Data Analysis',
      icon: <FaChartBar className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      skills: [
        { name: 'Python', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'Pandas', level: 80, color: 'from-blue-500 to-teal-500' },
        { name: 'NumPy', level: 75, color: 'from-blue-500 to-teal-500' },
        { name: 'Matplotlib', level: 70, color: 'from-blue-500 to-teal-500' },
        { name: 'SQL', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'Excel', level: 90, color: 'from-blue-500 to-teal-500' }
      ]
    },
    {
      id: 'tools',
      name: 'Tools & Technologies',
      icon: <FaTools className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      skills: [
        { name: 'Git', level: 90, color: 'from-blue-500 to-teal-500' },
        { name: 'Docker', level: 70, color: 'from-blue-500 to-teal-500' },
        { name: 'AWS', level: 65, color: 'from-blue-500 to-teal-500' },
        { name: 'Vercel', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'Figma', level: 75, color: 'from-blue-500 to-teal-500' },
        { name: 'VS Code', level: 95, color: 'from-blue-500 to-teal-500' }
      ]
    },
    {
      id: 'soft',
      name: 'Soft Skills',
      icon: <FaHandshake className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      skills: [
        { name: 'Problem Solving', level: 90, color: 'from-blue-500 to-teal-500' },
        { name: 'Communication', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'Team Collaboration', level: 88, color: 'from-blue-500 to-teal-500' },
        { name: 'Time Management', level: 80, color: 'from-blue-500 to-teal-500' },
        { name: 'Learning Ability', level: 95, color: 'from-blue-500 to-teal-500' },
        { name: 'Adaptability', level: 85, color: 'from-blue-500 to-teal-500' }
      ]
    },
    {
      id: 'cognitive',
      name: 'Cognitive Skills',
      icon: <FaBrain className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      skills: [
        { name: 'Critical Thinking', level: 88, color: 'from-blue-500 to-teal-500' },
        { name: 'Analytical Skills', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'Creative Problem Solving', level: 82, color: 'from-blue-500 to-teal-500' },
        { name: 'Strategic Planning', level: 78, color: 'from-blue-500 to-teal-500' },
        { name: 'Decision Making', level: 85, color: 'from-blue-500 to-teal-500' },
        { name: 'Innovation', level: 80, color: 'from-blue-500 to-teal-500' }
      ]
    }
  ]

  const currentCategory = skillCategories.find(cat => cat.id === activeCategory)

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Skills</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and professional capabilities.
          </p>
        </div>

        {/* Category Tabs - Horizontal Layout */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {skillCategories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 whitespace-nowrap animate-fade-in-up ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg animate-pulse'
                  : 'bg-slate-800/50 text-gray-300 hover:text-white hover:bg-slate-700/50 border border-slate-700/50'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="group-hover:rotate-12 transition-transform duration-300">{category.icon}</span>
              <span className="text-sm">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className={`grid md:grid-cols-2 gap-8 mb-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {currentCategory?.skills.map((skill, index) => (
            <div 
              key={index} 
              className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 relative overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-border opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              
              {/* Floating particles effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute top-2 left-2 w-1 h-1 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                <div className="absolute top-4 right-4 w-1 h-1 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-white font-semibold text-lg group-hover:text-blue-400 transition-colors duration-300 group-hover:scale-105 transform">{skill.name}</h3>
                  <span className="text-blue-400 font-medium group-hover:text-white transition-colors duration-300 group-hover:scale-110 transform">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out animate-pulse`}
                    style={{ 
                      width: `${skill.level}%`,
                      animationDelay: `${index * 200}ms`
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills - Updated with better icons and content */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Professional Experience */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <div className="flex items-center justify-center mb-4">
              <FaBriefcase className="w-8 h-8 text-blue-400 group-hover:animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 text-center group-hover:text-blue-400 transition-colors duration-300">Professional Experience</h3>
            <div className="space-y-4">
              {[
                { label: 'Full-Stack Development', years: '4+ years' },
                { label: 'React & Next.js', years: '3+ years' },
                { label: 'UI/UX Design', years: '2+ years' },
                { label: 'Team Leadership', years: '2+ years' }
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center hover:bg-slate-700/30 p-2 rounded-lg transition-all duration-300 group">
                  <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">{item.label}</span>
                  <span className="text-blue-400 font-semibold text-sm group-hover:scale-110 transform transition-transform duration-300">{item.years}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Achievements */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-teal-500/50 transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-center mb-4">
              <FaTrophy className="w-8 h-8 text-teal-400 group-hover:animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 text-center group-hover:text-teal-400 transition-colors duration-300">Technical Achievements</h3>
            <div className="space-y-3">
              {[
                '50+ Projects Completed',
                'Performance Optimization Expert',
                'Responsive Design Specialist',
                'Code Quality Advocate'
              ].map((achievement, index) => (
                <div key={index} className="flex items-center space-x-2 hover:bg-slate-700/30 p-2 rounded-lg transition-all duration-300 group">
                  <div className="w-2 h-2 bg-teal-500 rounded-full group-hover:scale-150 transform transition-transform duration-300"></div>
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors duration-300">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Future Goals */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center justify-center mb-4">
              <FaStar className="w-8 h-8 text-cyan-400 group-hover:animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 text-center group-hover:text-cyan-400 transition-colors duration-300">Future Goals</h3>
            <div className="space-y-3">
              {[
                'Advanced AI Integration',
                'Microservices Architecture',
                'Cloud-Native Development',
                'Open Source Contributions'
              ].map((goal, index) => (
                <div key={index} className="flex items-center space-x-2 hover:bg-slate-700/30 p-2 rounded-lg transition-all duration-300 group">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full group-hover:scale-150 transform transition-transform duration-300"></div>
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors duration-300">{goal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-4">Ready to work together?</h3>
          <p className="text-gray-400 mb-8">I'm always excited to take on new challenges and learn new technologies.</p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
          >
            Start a Project
          </a>
        </div>
      </div>
    </div>
  )
}

export default Skills 