import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Upload, Sparkles, FileText } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="min-h-screen pt-20 bg-gradient-to-br from-[#27e3e3] via-[#35e8e8] to-[#1ad8d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/10 text-black text-sm font-medium backdrop-blur-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Resume Analysis
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-black">
                Transform Your Resume
                <br />
                <span className="text-white drop-shadow-lg">
                  Land Your Dream Job
                </span>
              </h1>
              <p className="text-xl text-black/80 leading-relaxed font-medium">
                Get AI-powered feedback on your resume, optimize for ATS systems, and create perfect resumes tailored to any job description in minutes.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Link 
                to="/analyze"
                className="group bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-xl"
              >
                Start Analyzing
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link> */}
              <Link 
                to="/generate"
                className="border-2 border-black text-black px-8 py-4 rounded-full font-semibold hover:bg-black hover:text-white transition-all duration-300 flex items-center justify-center"
              >
                <Upload className="mr-2 h-5 w-5" />
                Upload Resume
              </Link>
            </div>

            <div className="flex items-center space-x-8 text-sm text-black">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-white drop-shadow-md" />
                <span className="font-medium">Free Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-white drop-shadow-md" />
                <span className="font-medium">ATS Optimized</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-white drop-shadow-md" />
                <span className="font-medium">Instant Results</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-white/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white p-8 rounded-3xl shadow-2xl border border-white/30 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#27e3e3] rounded-xl flex items-center justify-center">
                    <FileText className="h-6 w-6 text-black" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black">Resume Analysis</h3>
                    <p className="text-black/60 text-sm">AI-powered feedback</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-black/70">ATS Compatibility</span>
                    <span className="text-sm font-semibold text-black">92%</span>
                  </div>
                  <div className="w-full bg-black/10 rounded-full h-2">
                    <div className="bg-[#27e3e3] h-2 rounded-full w-[92%]"></div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-black/70">Keyword Match</span>
                    <span className="text-sm font-semibold text-black">87%</span>
                  </div>
                  <div className="w-full bg-black/10 rounded-full h-2">
                    <div className="bg-[#27e3e3] h-2 rounded-full w-[87%]"></div>
                  </div>
                </div>

                <div className="bg-[#27e3e3]/20 p-4 rounded-xl border border-[#27e3e3]/30">
                  <p className="text-sm text-black">
                    <strong>Recommendation:</strong> Add 3 more technical skills mentioned in the job description to improve your match score.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;