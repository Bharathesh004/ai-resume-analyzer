import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Zap, Target, Star, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Resume Analysis",
      description: "Get detailed AI-powered feedback on your resume with actionable insights to improve your chances.",
      link: "/analyze"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "ATS Resume Builder",
      description: "Create ATS-friendly resumes automatically using AI that passes through applicant tracking systems.",
      link: "/generate"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Job Match Score",
      description: "See how well your resume matches specific job descriptions with our intelligent matching algorithm.",
      link: "/analyze"
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Keyword Optimization",
      description: "Discover missing keywords and optimize your resume content to rank higher in ATS systems.",
      link: "/analyze"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black">
            Our Services
          </h2>
          <p className="text-xl text-black/70 max-w-3xl mx-auto">
            Comprehensive AI-powered tools to help you create the perfect resume and land your dream job
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-[#27e3e3] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#27e3e3]/5 to-[#27e3e3]/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
              
              <div className="relative">
                <div className="inline-flex p-3 rounded-xl bg-[#27e3e3] text-black mb-6">
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-black mb-4">{service.title}</h3>
                <p className="text-black/70 leading-relaxed mb-6">{service.description}</p>
                
                {/* <Link 
                  to={service.link}
                  className="inline-flex items-center text-[#27e3e3] font-semibold hover:text-black transition-colors group"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link> */}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-[#27e3e3] to-[#1ad8d8] p-12 rounded-3xl">
            <h3 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Join thousands of job seekers who have successfully landed their dream jobs with our AI-powered tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* <Link 
                to="/analyze"
                className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
              >
                Start Free Analysis
              </Link> */}
              {/* <Link 
                to="/generate"
                className="border-2 border-black text-black px-8 py-4 rounded-full font-semibold hover:bg-black hover:text-white transition-all duration-300"
              >
                Create Resume
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;