import React, { useState } from "react";
import {
  Home,
  MessageCircleHeart,
  Phone,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Clock,
  Star,
  ChevronUp,
} from "lucide-react";
import Logo from "../Utility/Logo";
import { Link } from "react-router-dom";

// Placeholder background image URL. You should replace this with your own image.
const bgImage = "./Images/footer.jpg";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && agreedToTerms) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/share/16yTiCrWzZ/",
      label: "Facebook",
    },
    {
      icon: Twitter,
      href: "https://www.youtube.com/@mystichealpriyanka",
      label: "Twitter",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/mystichealpriyanka?igsh=ZndzZXg2dGkzd2pj",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@mystichealpriyanka",
      label: "YouTube",
    },
  ];

  return (
    <footer
      className="relative text-white py-20 overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Animated Background Overlay */}
      <div className="absolute inset-0 bg-black/90"></div>

      {/* Floating Stars Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Star
            key={i}
            className={`absolute text-yellow-300/30 animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              fontSize: `${Math.random() * 8 + 4}px`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Logo and Contact Info */}
          <div className="flex flex-col space-y-6">
            {/* Logo with glow effect */}
            <div className="flex items-center space-x-2 group">
              <div className="p-2  rounded-full shadow-lg group-hover:shadow-orange-400/50 transition-all duration-300">
                <Logo />
              </div>
            </div>

            {/* Enhanced Description */}
            <p className="text-sm leading-relaxed text-gray-300 font-light">
              Discover the mysteries of the cosmos and unlock your destiny with
              our expert astrological guidance and personalized readings.
            </p>

            {/* Contact Details with hover effects */}
            <div className="flex flex-col space-y-4 pt-4">
              <div className="flex items-start space-x-3 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <MapPin className="text-xl mt-1 text-orange-400 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">
                    Delhi India
                  </p>
                  <p className="text-xs text-gray-400">
                    Visit our mystical sanctuary
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <Phone className="text-xl mt-1 text-orange-400 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">
                    +91 8750967774
                  </p>
                  <p className="text-xs text-gray-400">
                    24/7 Spiritual Guidance
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <Mail className="text-xl mt-1 text-orange-400 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">
                    healwithtarot558@gmail.com
                  </p>
                  <p className="text-xs text-gray-400">
                    Get personalized readings
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <Clock className="text-xl mt-1 text-orange-400 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">
                    Mon - Sun: 9:00 AM - 11:00 PM
                  </p>
                  <p className="text-xs text-gray-400">Always here for you</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/about", text: "About Us" },
                { to: "/", text: "Blog" },
                { to: "/about", text: "Astrologers" },
                { to: "/form", text: "Appointment" },
                { to: "/contact", text: "Contact Us" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Horoscope Forecasts */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Horoscope Forecasts
            </h4>
            <ul className="space-y-3">
              {[
                "Daily Horoscope",
                "Weekly Forecast",
                "Monthly Predictions",
                "Love Compatibility",
                "Career Guidance",
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to="/service"
                    className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"
                  >
                    <Star className="w-4 h-4 text-yellow-400 mr-3 group-hover:rotate-180 transition-transform duration-500" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Cosmic Newsletter
            </h4>
            <p className="text-sm leading-relaxed text-gray-300 font-light">
              Subscribe to receive weekly astrological insights, celestial
              events, and personalized cosmic guidance directly to your inbox.
            </p>

            {/* Enhanced Email Subscription Form */}
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full p-4 pr-14 text-gray-800 bg-white/95 backdrop-blur-sm rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all duration-300 placeholder-gray-500"
                  required
                />
                <button
                  type="submit"
                  disabled={!agreedToTerms || !email}
                  className="absolute right-2 top-2 p-3 bg-gradient-to-r from-orange-400 to-amber-500 text-white rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-orange-400/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {/* Success Message */}
              {isSubscribed && (
                <div className="p-3 bg-green-500/20 border border-green-400/30 rounded-lg text-green-300 text-sm animate-pulse">
                  ✨ Welcome to the cosmic family! Check your email for
                  confirmation.
                </div>
              )}

              {/* Privacy Checkbox */}
              <div className="flex items-start space-x-3 text-sm">
                <input
                  type="checkbox"
                  id="agreement"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 text-orange-600 bg-white/10 border-gray-400 rounded focus:ring-orange-500 focus:ring-2"
                />
                <label
                  htmlFor="agreement"
                  className="text-gray-300 cursor-pointer hover:text-white transition-colors"
                >
                  I agree to receive cosmic insights and understand that my data
                  is stored securely according to our privacy policy.
                </label>
              </div>
            </form>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-gray-600/30">
          <div className="flex items-center space-x-6 mb-6 md:mb-0">
            <p className="text-gray-300 font-medium">Follow the Stars:</p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-orange-400 hover:to-amber-500 hover:scale-110 transition-all duration-300 group"
                >
                  <social.icon className="w-5 h-5 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="w-12 h-12 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-orange-400/30"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Enhanced Copyright Section */}
        <div className="text-center pt-8 border-t border-gray-600/30">
          <p className="text-gray-400 text-sm mb-2">
            Copyright © 2024 MysticalPriyanka. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-500">
            ✨ Crafted with cosmic energy and stardust ✨
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
