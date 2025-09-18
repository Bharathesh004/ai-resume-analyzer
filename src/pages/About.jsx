import React from 'react';
import { Users, Target, Award, Heart, Zap, Shield } from 'lucide-react';
import ceoPhoto from '../assets/saniha IMG 2.jpg';

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#27e3e3] via-[#35e8e8] to-[#1ad8d8] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/10 text-black text-sm font-medium backdrop-blur-sm">
              <Users className="w-4 h-4 mr-2" />
              About Our Team
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-black">
              We're Building the Future of
              <br />
              <span className="text-white drop-shadow-lg">
                Job Applications
              </span>
            </h1>
            <p className="text-xl text-black/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Lexi is revolutionizing how job seekers approach their career journey with AI-powered tools that make resume optimization simple, effective, and accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that every job seeker deserves the tools and insights needed to present their best self to potential employers. Our AI-powered platform democratizes access to professional resume optimization, making career advancement accessible to everyone.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                By combining cutting-edge artificial intelligence with industry best practices, we help candidates navigate the complex world of ATS systems and stand out in competitive job markets.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#27e3e3]/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-[#27e3e3] to-[#1ad8d8] p-8 rounded-3xl shadow-2xl">
                <div className="text-center text-white">
                  <Target className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Our Vision</h3>
                  <p className="text-lg">
                    To become the leading platform that bridges the gap between talented professionals and their dream careers through intelligent, personalized career guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and shape how we serve our community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600">
                We constantly push the boundaries of what's possible with AI and machine learning to deliver cutting-edge solutions for our users.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center mb-6">
                <Heart className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Empathy</h3>
              <p className="text-gray-600">
                We understand the challenges job seekers face and design our solutions with genuine care for their success and well-being.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Trust</h3>
              <p className="text-gray-600">
                We build lasting relationships with our users through transparency, reliability, and consistent delivery of exceptional results.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center mb-6">
                <Award className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in every aspect of our platform, from user experience to the quality of our AI recommendations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Community</h3>
              <p className="text-gray-600">
                We foster a supportive community where job seekers can learn, grow, and support each other in their career journeys.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center mb-6">
                <Target className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Results</h3>
              <p className="text-gray-600">
                We're committed to delivering measurable results that help our users achieve their career goals and land their dream jobs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate professionals dedicated to revolutionizing the job application process.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                         <div className="text-center">
                               <div className="w-40 h-40 rounded-full mx-auto mb-6 overflow-hidden border-4 border-[#27e3e3] shadow-lg">
                  <img 
                    src={ceoPhoto} 
                    alt="Saniha Shetty - Founder & CEO" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Saniha Shetty</h3>
               <p className="text-[#27e3e3] font-semibold mb-2">Founder & CEO</p>
               <p className="text-gray-600">
                 Visionary leader passionate about democratizing access to career advancement tools.
               </p>
             </div>

            <div className="text-center">
              <div className="w-40 h-40 bg-gradient-to-br from-[#27e3e3] to-[#1ad8d8] rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-5xl font-bold text-black">A</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">AI Team</h3>
              <p className="text-[#27e3e3] font-semibold mb-2">Machine Learning Engineers</p>
              <p className="text-gray-600">
                Experts in natural language processing and AI optimization algorithms.
              </p>
            </div>

            <div className="text-center">
              <div className="w-40 h-40 bg-gradient-to-br from-[#27e3e3] to-[#1ad8d8] rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-5xl font-bold text-black">D</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Design Team</h3>
              <p className="text-[#27e3e3] font-semibold mb-2">UX/UI Designers</p>
              <p className="text-gray-600">
                Creative professionals focused on delivering exceptional user experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#27e3e3] via-[#35e8e8] to-[#1ad8d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-black mb-2">10K+</div>
              <div className="text-black/80 font-medium">Resumes Analyzed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">95%</div>
              <div className="text-black/80 font-medium">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">50+</div>
              <div className="text-black/80 font-medium">Job Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">24/7</div>
              <div className="text-black/80 font-medium">AI Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
