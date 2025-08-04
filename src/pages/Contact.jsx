import { useState, useEffect } from 'react'
import { FaEnvelope, FaLinkedin, FaGithub, FaTwitter, FaFacebook, FaInstagram, FaUser, FaPhone, FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa'

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
    setIsSubmitting(false)
    
    // Show success message (you can implement a toast notification here)
    alert('Thank you for your message! I\'ll get back to you soon.')
  }

  const contactInfo = [
    {
      icon: <FaUser className="text-2xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      title: "Name",
      value: "Habib Baddour",
      href: "#"
    },
    {
      icon: <FaEnvelope className="text-2xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      title: "Email",
      value: "habibbaddour.dev@gmail.com",
      href: "mailto:habibbaddour.dev@gmail.com"
    },
    {
      icon: <FaPhone className="text-2xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      title: "Phone",
      value: "(+963) 955-362-080",
      href: "tel:+963955362080"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl text-gray-300 group-hover:text-white transition-colors duration-300" />,
      title: "Location",
      value: "Damascus, Syria",
      href: "#"
    },

  ]

  const socialLinks = [
    { 
      icon: <FaLinkedin className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />, 
      name: "LinkedIn", 
      href: "https://linkedin.com/in/habibbaddour" 
    },
    { 
      icon: <FaGithub className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />, 
      name: "GitHub", 
      href: "https://github.com/habibbaddour" 
    },
    { 
      icon: <FaTwitter className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />, 
      name: "Twitter", 
      href: "https://twitter.com/habibbaddour" 
    },
    { 
      icon: <FaFacebook className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />, 
      name: "Facebook", 
      href: "https://facebook.com/habibbaddour" 
    },
    { 
      icon: <FaInstagram className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />, 
      name: "Instagram", 
      href: "https://instagram.com/habibbaddour" 
    }
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Get In <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            I'm always interested in hearing about new opportunities and exciting projects. 
            Let's discuss how we can work together!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
              <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-300 font-medium mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-300 font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-gray-300 font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-gray-300 font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {/* Contact Details */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                             <div className="space-y-4">
                 {contactInfo.map((info, index) => (
                   <a
                     key={index}
                     href={info.href}
                     target={info.href.startsWith('http') ? '_blank' : '_self'}
                     rel={info.href.startsWith('http') ? 'noopener noreferrer' : ''}
                     className="flex items-center space-x-4 p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group hover:scale-105"
                   >
                     <div className="group-hover:scale-110 transition-transform duration-300">
                       {info.icon}
                     </div>
                     <div>
                       <h4 className="text-white font-semibold group-hover:text-blue-400 transition-colors duration-300">{info.title}</h4>
                       <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{info.value}</p>
                     </div>
                   </a>
                 ))}
               </div>
            </div>

                         {/* Social Links */}
             <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
               <h3 className="text-2xl font-bold text-white mb-6">Follow Me</h3>
               <div className="grid grid-cols-2 gap-4">
                 {socialLinks.map((social, index) => (
                   <a
                     key={index}
                     href={social.href}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex items-center space-x-3 p-4 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group hover:scale-105"
                   >
                     <span className="group-hover:scale-110 transition-transform duration-300">
                       {social.icon}
                     </span>
                     <span className="text-white font-medium group-hover:text-blue-400 transition-colors duration-300">{social.name}</span>
                   </a>
                 ))}
               </div>
             </div>

                         {/* Availability */}
             <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
               <h3 className="text-2xl font-bold text-white mb-6">Availability</h3>
               <div className="space-y-4">
                 <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group hover:scale-105">
                   <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse group-hover:scale-125 transition-transform duration-300"></div>
                   <span className="text-gray-300 group-hover:text-green-400 transition-colors duration-300">Available for new projects</span>
                 </div>
                 <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group hover:scale-105">
                   <div className="w-3 h-3 bg-yellow-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                   <span className="text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">Part-time opportunities</span>
                 </div>
                 <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group hover:scale-105">
                   <div className="w-3 h-3 bg-blue-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                   <span className="text-gray-300 group-hover:text-blue-400 transition-colors duration-300">Freelance work</span>
                 </div>
               </div>
             </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Let's Work Together</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              I'm passionate about creating exceptional digital experiences. Whether you have a 
              project in mind or just want to chat about technology, I'd love to hear from you!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">24h</div>
                <div className="text-gray-400 text-sm">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">100%</div>
                <div className="text-gray-400 text-sm">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">50+</div>
                <div className="text-gray-400 text-sm">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact 