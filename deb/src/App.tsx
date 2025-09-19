import { useState, useEffect } from 'react';
import { Dumbbell, Users, Trophy, Clock, Star, MapPin, Phone, Mail, ChevronDown, Menu, X } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marathon Runner",
      text: "FitZone Pro transformed my training routine completely. The trainers are incredible and the equipment is top-notch!",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Bodybuilder",
      text: "Best gym I've ever been to. The atmosphere is motivating and the community is so supportive.",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Fitness Enthusiast",
      text: "Amazing classes and personal training. I've achieved results I never thought possible!",
      rating: 5
    }
  ];

  const classes = [
    { name: "HIIT Training", time: "6:00 AM - 7:00 AM", instructor: "Alex Rodriguez" },
    { name: "Yoga Flow", time: "8:00 AM - 9:00 AM", instructor: "Maya Patel" },
    { name: "CrossFit", time: "6:00 PM - 7:00 PM", instructor: "Jake Thompson" },
    { name: "Pilates", time: "7:00 PM - 8:00 PM", instructor: "Lisa Kim" }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-black/95 backdrop-blur-md py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                FitZone Pro
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-red-500 transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-red-500 transition-colors">About</button>
              <button onClick={() => scrollToSection('classes')} className="hover:text-red-500 transition-colors">Classes</button>
              <button onClick={() => scrollToSection('membership')} className="hover:text-red-500 transition-colors">Membership</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-red-500 transition-colors">Contact</button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 bg-black/95 backdrop-blur-md rounded-lg p-4">
              <div className="flex flex-col space-y-4">
                <button onClick={() => scrollToSection('home')} className="text-left hover:text-red-500 transition-colors">Home</button>
                <button onClick={() => scrollToSection('about')} className="text-left hover:text-red-500 transition-colors">About</button>
                <button onClick={() => scrollToSection('classes')} className="text-left hover:text-red-500 transition-colors">Classes</button>
                <button onClick={() => scrollToSection('membership')} className="text-left hover:text-red-500 transition-colors">Membership</button>
                <button onClick={() => scrollToSection('contact')} className="text-left hover:text-red-500 transition-colors">Contact</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/50 to-black/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center transform"
          style={{
            backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 800\"><defs><pattern id=\"gym\" patternUnits=\"userSpaceOnUse\" width=\"200\" height=\"200\"><rect width=\"200\" height=\"200\" fill=\"%23111\"/><circle cx=\"100\" cy=\"100\" r=\"80\" fill=\"none\" stroke=\"%23333\" stroke-width=\"2\"/><rect x=\"60\" y=\"90\" width=\"80\" height=\"20\" rx=\"10\" fill=\"%23666\"/></pattern></defs><rect width=\"100%\" height=\"100%\" fill=\"url(%23gym)\"/></svg>')",
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        ></div>
        
        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent animate-pulse">
            UNLEASH YOUR
            <br />
            <span className="text-red-500">POTENTIAL</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Transform your body, elevate your mind, and become the strongest version of yourself
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25">
              START YOUR JOURNEY
            </button>
            <button 
              onClick={() => scrollToSection('classes')}
              className="border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              VIEW CLASSES
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Why Choose FitZone Pro?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're not just a gym - we're your partner in achieving extraordinary results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-12 w-12 text-red-500" />,
                title: "Expert Trainers",
                description: "Certified professionals with years of experience helping you reach your goals safely and efficiently."
              },
              {
                icon: <Trophy className="h-12 w-12 text-red-500" />,
                title: "Premium Equipment",
                description: "State-of-the-art machines and free weights maintained to the highest standards for optimal performance."
              },
              {
                icon: <Clock className="h-12 w-12 text-red-500" />,
                title: "24/7 Access",
                description: "Train on your schedule with round-the-clock access to our fully equipped facility."
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Today's Classes
            </h2>
            <p className="text-xl text-gray-300">
              Join our high-energy group sessions led by expert instructors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {classes.map((cls, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-900/20 to-black border border-red-500/20 p-6 rounded-xl hover:border-red-500/40 transition-all duration-300 transform hover:scale-105"
              >
                <h3 className="text-xl font-bold mb-2 text-red-400">{cls.name}</h3>
                <p className="text-gray-300 mb-1">{cls.time}</p>
                <p className="text-gray-400 text-sm">with {cls.instructor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Success Stories
          </h2>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl mb-6 text-gray-200">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <div>
                <p className="font-semibold text-red-400">{testimonials[currentTestimonial].name}</p>
                <p className="text-gray-400">{testimonials[currentTestimonial].role}</p>
              </div>
            </div>
            
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-red-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Membership Plans
            </h2>
            <p className="text-xl text-gray-300">
              Choose the plan that fits your lifestyle and goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "BASIC",
                price: "$29",
                period: "/month",
                features: ["Gym Access", "Locker Room", "Basic Equipment"]
              },
              {
                name: "PRO",
                price: "$59",
                period: "/month",
                features: ["Everything in Basic", "Group Classes", "Personal Training Session", "Nutrition Consultation"],
                popular: true
              },
              {
                name: "ELITE",
                price: "$99",
                period: "/month",
                features: ["Everything in Pro", "Unlimited Personal Training", "Custom Meal Plans", "Recovery Room Access"]
              }
            ].map((plan, index) => (
              <div 
                key={index}
                className={`relative p-8 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-red-600 to-red-700 shadow-xl shadow-red-500/25' 
                    : 'bg-gradient-to-br from-gray-800 to-gray-900'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-orange-500 text-black px-4 py-1 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-300">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-white text-red-600 hover:bg-gray-100' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}>
                  GET STARTED
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300">
              Ready to start your fitness journey? We're here to help!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Visit Our Gym</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <MapPin className="h-6 w-6 text-red-500" />
                  <span>123 Fitness Street, Muscle City, MC 12345</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-red-500" />
                  <span>(555) 123-GAINS</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 text-red-500" />
                  <span>info@fitzonepro.com</span>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="text-xl font-bold mb-4">Hours</h4>
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>5:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>7:00 AM - 9:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-red-500 focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-red-500 focus:outline-none transition-colors"
                />
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-red-500 focus:outline-none transition-colors"
                ></textarea>
                <button 
                  onClick={() => alert('Message sent! We\'ll get back to you soon.')}
                  className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 py-4 rounded-lg font-semibold transition-all duration-300"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Dumbbell className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                FitZone Pro
              </span>
            </div>
            <p className="text-gray-400">
              © 2024 FitZone Pro. All rights reserved. Transform your life today.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}