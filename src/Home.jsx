import React, { useState, useEffect } from 'react';
import { Star, Moon, Sun, Calendar, User, Mail, Phone, MapPin, ChevronDown, Menu, X, Play, Clock, Users, Award } from 'lucide-react';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedZodiac, setSelectedZodiac] = useState('aries');

  const zodiacSigns = [
    { name: 'Aries', dates: 'Mar 21 - Apr 19', icon: '♈', color: 'from-red-500 to-orange-500' },
    { name: 'Taurus', dates: 'Apr 20 - May 20', icon: '♉', color: 'from-green-500 to-emerald-500' },
    { name: 'Gemini', dates: 'May 21 - Jun 20', icon: '♊', color: 'from-yellow-500 to-amber-500' },
    { name: 'Cancer', dates: 'Jun 21 - Jul 22', icon: '♋', color: 'from-blue-500 to-cyan-500' },
    { name: 'Leo', dates: 'Jul 23 - Aug 22', icon: '♌', color: 'from-orange-500 to-red-500' },
    { name: 'Virgo', dates: 'Aug 23 - Sep 22', icon: '♍', color: 'from-green-600 to-teal-500' },
    { name: 'Libra', dates: 'Sep 23 - Oct 22', icon: '♎', color: 'from-pink-500 to-rose-500' },
    { name: 'Scorpio', dates: 'Oct 23 - Nov 21', icon: '♏', color: 'from-purple-600 to-indigo-600' },
    { name: 'Sagittarius', dates: 'Nov 22 - Dec 21', icon: '♐', color: 'from-blue-600 to-purple-600' },
    { name: 'Capricorn', dates: 'Dec 22 - Jan 19', icon: '♑', color: 'from-gray-600 to-slate-600' },
    { name: 'Aquarius', dates: 'Jan 20 - Feb 18', icon: '♒', color: 'from-cyan-500 to-blue-500' },
    { name: 'Pisces', dates: 'Feb 19 - Mar 20', icon: '♓', color: 'from-indigo-500 to-purple-500' }
  ];

  const services = [
    {
      title: 'Birth Chart Reading',
      description: 'Comprehensive analysis of your natal chart revealing personality traits and life path',
      icon: <Star className="w-8 h-8" />,
      price: '$99'
    },
    {
      title: 'Horoscope Consultation',
      description: 'Daily, weekly, and monthly predictions based on your zodiac sign',
      icon: <Sun className="w-8 h-8" />,
      price: '$49'
    },
    {
      title: 'Tarot Reading',
      description: 'Insightful card readings to guide you through life\'s challenges',
      icon: <Moon className="w-8 h-8" />,
      price: '$69'
    },
    {
      title: 'Relationship Compatibility',
      description: 'Discover the cosmic connection between you and your partner',
      icon: <Users className="w-8 h-8" />,
      price: '$79'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'The birth chart reading was incredibly accurate and insightful. It helped me understand myself better.',
      rating: 5,
      image: '👤'
    },
    {
      name: 'Michael Chen',
      text: 'Amazing horoscope predictions! The guidance has been spot-on for the past year.',
      rating: 5,
      image: '👤'
    },
    {
      name: 'Emily Rodriguez',
      text: 'The tarot reading provided clarity during a difficult time. Highly recommended!',
      rating: 5,
      image: '👤'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const horoscopes = {
    aries: "Today brings exciting opportunities for new beginnings. Your natural leadership will shine through in professional matters. Trust your instincts when making important decisions.",
    taurus: "Financial stability takes center stage today. Your practical approach to money matters will yield positive results. Take time to appreciate life's simple pleasures.",
    gemini: "Communication is key today. Your wit and charm will open doors to new connections. Stay curious and embrace learning opportunities that come your way.",
    cancer: "Family and home life require your attention today. Your nurturing nature will be appreciated by loved ones. Trust your emotional intuition in personal matters.",
    leo: "Your creativity and confidence are at their peak today. Take center stage and showcase your talents. Romance may blossom in unexpected ways.",
    virgo: "Organization and attention to detail will serve you well today. Focus on health and wellness routines. Your analytical skills will solve complex problems.",
    libra: "Balance and harmony are essential today. Your diplomatic skills will resolve conflicts. Beauty and aesthetics may play an important role in your day.",
    scorpio: "Deep transformation is occurring in your life. Trust the process and embrace change. Your intuitive powers are heightened today.",
    sagittarius: "Adventure and expansion call to you today. Your optimistic outlook inspires others. Consider planning a journey or exploring new philosophies.",
    capricorn: "Hard work and determination will pay off today. Your ambitious nature drives you toward success. Focus on long-term goals and career advancement.",
    aquarius: "Innovation and humanitarian efforts take precedence today. Your unique perspective offers solutions to group challenges. Embrace your individuality.",
    pisces: "Intuition and spirituality guide you today. Your compassionate nature helps others heal. Pay attention to dreams and subtle messages from the universe."
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
      {/* Navigation */}
      

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse delay-500"></div>
          <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-pulse delay-700"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Unlock the
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                Cosmic Secrets
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover your destiny through the ancient wisdom of astrology. Get personalized readings and guidance from certified astrologers.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-gradient-to-r from-yellow-500 to-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105">
              Get Your Reading
            </button>
            <button className="border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">10K+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400">15+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">5K+</div>
              <div className="text-gray-400">Readings Done</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">24/7</div>
              <div className="text-gray-400">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Our Services
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore the mystical world of astrology with our comprehensive range of services designed to guide you on your spiritual journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300 border border-white/10">
                <div className="text-yellow-400 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-300 mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-yellow-400">{service.price}</span>
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horoscope Section */}
      <section id="horoscope" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                Daily Horoscope
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover what the stars have in store for you today. Select your zodiac sign for personalized insights.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
            {zodiacSigns.map((sign, index) => (
              <button
                key={index}
                onClick={() => setSelectedZodiac(sign.name.toLowerCase())}
                className={`p-4 rounded-xl transition-all duration-300 ${
                  selectedZodiac === sign.name.toLowerCase()
                    ? `bg-gradient-to-r ${sign.color} shadow-lg scale-105`
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <div className="text-3xl mb-2">{sign.icon}</div>
                <div className="text-sm font-semibold">{sign.name}</div>
                <div className="text-xs text-gray-400">{sign.dates}</div>
              </button>
            ))}
          </div>
          
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
              <div className="text-4xl mr-4">
                {zodiacSigns.find(sign => sign.name.toLowerCase() === selectedZodiac)?.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold capitalize">{selectedZodiac}</h3>
                <p className="text-gray-400">Today's Reading</p>
              </div>
            </div>
            <p className="text-lg text-gray-200 leading-relaxed">
              {horoscopes[selectedZodiac]}
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
                What Our Clients Say
              </span>
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <div className="text-center">
                <div className="text-6xl mb-4">{testimonials[currentSlide].image}</div>
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-xl text-gray-200 mb-6 italic">
                  "{testimonials[currentSlide].text}"
                </p>
                <h4 className="text-lg font-semibold">{testimonials[currentSlide].name}</h4>
              </div>
            </div>
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? 'bg-yellow-400' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                <span className="bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  About Our Practice
                </span>
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                With over 15 years of experience in the mystical arts, our team of certified astrologers combines ancient wisdom with modern insights to provide you with accurate and meaningful guidance.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                We believe that understanding your cosmic blueprint can unlock your potential and guide you toward a more fulfilling life. Our personalized approach ensures that each reading is unique to your individual journey.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-lg font-semibold">Certified</div>
                  <div className="text-sm text-gray-400">Professional Astrologers</div>
                </div>
                <div className="text-center">
                  <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-lg font-semibold">15+ Years</div>
                  <div className="text-sm text-gray-400">Experience</div>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-lg font-semibold">10K+</div>
                  <div className="text-sm text-gray-400">Happy Clients</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl p-8 backdrop-blur-md border border-white/10">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Star className="w-16 h-16 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Master Astrologer</h3>
                  <p className="text-gray-300">
                    "Every soul has a unique cosmic signature that reveals their path to enlightenment and success. It is my honor to help you discover yours."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to unlock your cosmic potential? Reach out to us for a personalized consultation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-yellow-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Phone</h3>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-yellow-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Email</h3>
                    <p className="text-gray-300">info@celestialastrology.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-yellow-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Address</h3>
                    <p className="text-gray-300">123 Mystic Avenue<br />Spiritual District, NY 10001</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-yellow-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Hours</h3>
                    <p className="text-gray-300">Monday - Friday: 9AM - 8PM<br />Weekend: 10AM - 6PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Birth Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Tell us about your spiritual journey..."
                  />
                </div>
                
                <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black/40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">Celestial</span>
              </div>
              <p className="text-gray-400">Guiding souls through the cosmic wisdom of the stars since 2008.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space"></ul>
              </div>
              </div>
              </div>
              </footer>
              </div>
  )}
  export default Home