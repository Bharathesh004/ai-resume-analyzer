import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Download, User, Briefcase, GraduationCap, Code, Eye, Plus, Trash2, Wand2, Sparkles, Lightbulb } from 'lucide-react';

const Generate = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const resumeRef = useRef();
  
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    template: 'modern'
  });

  const [suggestedSkills, setSuggestedSkills] = useState([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const stop = new Set(['the','and','for','with','you','your','our','to','in','of','a','an','on','at','as','by','is','are','be','this','that','from','or','we','was','were','have','has','had','will','shall','can','could','should','would','into','over','under','about','than','then','there','here','it','its','their','them','they','i']);
  const tokenize = (text) => (text || '').toLowerCase().replace(/[^a-z0-9+#\. ]/g, ' ').split(/\s+/).filter(Boolean);
  const topKeywords = (text, k = 10) => {
    const freq = new Map();
    for (const tok of tokenize(text)) {
      if (tok.length < 3 || stop.has(tok)) continue;
      freq.set(tok, (freq.get(tok) || 0) + 1);
    }
    return Array.from(freq.entries()).sort((a,b) => b[1]-a[1]).slice(0, k).map(([w]) => w);
  };

  const generateSmartSummary = () => {
    try {
      setIsSummarizing(true);
      const name = formData.personalInfo.fullName || 'Professional';
      const firstRole = formData.experience[0]?.position || 'candidate';
      const company = formData.experience[0]?.company;
      const skills = (formData.skills || []).map(s => s.name).filter(Boolean).slice(0,6);
      const expText = (formData.experience || []).map(e => [e.position, e.company, e.description].join(' ')).join(' ');
      const keywords = topKeywords(expText + ' ' + (formData.personalInfo.summary || ''), 8).filter(k => !skills.includes(k));
      const keyLine = [...new Set([...skills, ...keywords])].slice(0,8).join(', ');
      const base = `${name} ${company ? `with experience at ${company}` : ''} seeking ${firstRole} roles. `;
      const value = 'Proven ability to deliver results, collaborate cross‑functionally, and continuously learn.';
      const summary = `${base}Key strengths: ${keyLine}. ${value}`.replace(/\s+/g,' ').trim();
      setFormData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, summary } }));
    } finally {
      setIsSummarizing(false);
    }
  };

  const suggestSkillsFromExperience = () => {
    setIsSuggesting(true);
    const expText = (formData.experience || []).map(e => [e.position, e.company, e.description].join(' ')).join(' ');
    const keywords = topKeywords(expText, 15);
    const existing = new Set((formData.skills || []).map(s => s.name.toLowerCase()));
    const suggestions = keywords.filter(k => !existing.has(k.toLowerCase())).slice(0,10);
    setSuggestedSkills(suggestions);
    setIsSuggesting(false);
  };

  const addSuggestedSkill = (name) => {
    if (!name) return;
    setFormData(prev => ({ ...prev, skills: [...prev.skills, { name, level: 'Intermediate' }] }));
    setSuggestedSkills(suggestedSkills.filter(s => s !== name));
  };

  const templates = [
    { id: 'modern', name: 'Modern', description: 'Clean and contemporary design' },
    { id: 'classic', name: 'Classic', description: 'Traditional professional format' },
    { id: 'creative', name: 'Creative', description: 'Unique design for creative roles' },
    { id: 'minimal', name: 'Minimal', description: 'Simple and elegant layout' }
  ];

  const steps = [
    { id: 1, title: 'Personal Info', icon: User },
    { id: 2, title: 'Experience', icon: Briefcase },
    { id: 3, title: 'Education', icon: GraduationCap },
    { id: 4, title: 'Skills', icon: Code },
  ];

  const handleInputChange = (section, field, value, index = null) => {
    if (index !== null) {
      setFormData(prev => ({
        ...prev,
        [section]: prev[section].map((item, i) => 
          i === index ? { ...item, [field]: value } : item
        )
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    }
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }]
    }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, {
        institution: '',
        degree: '',
        field: '',
        startYear: '',
        endYear: '',
        gpa: ''
      }]
    }));
  };

  const addSkill = () => {
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, { name: '', level: 'Intermediate' }]
    }));
  };

  const removeItem = (section, index) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleGenerate = () => {
    setShowPreview(true);
  };

  const downloadPDF = () => {
    const printContent = resumeRef.current;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const getTemplateStyles = () => {
    const baseStyles = "bg-white shadow-lg rounded-lg p-8 max-w-4xl mx-auto";
    
    switch (formData.template) {
      case 'modern':
        return `${baseStyles} border-l-4 border-blue-500`;
      case 'classic':
        return `${baseStyles} border border-gray-300`;
      case 'creative':
        return `${baseStyles} bg-gradient-to-br from-purple-50 to-pink-50`;
      case 'minimal':
        return `${baseStyles} shadow-sm border border-gray-100`;
      default:
        return baseStyles;
    }
  };

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#27e3e3] to-[#aef7f7] py-8 pt-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <button 
              onClick={() => setShowPreview(false)}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Editor
            </button>
            <button 
              onClick={downloadPDF}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>

          <div ref={resumeRef} className={getTemplateStyles()}>
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {formData.personalInfo.fullName || 'Your Name'}
              </h1>
              <div className="flex flex-wrap justify-center gap-4 text-gray-600">
                {formData.personalInfo.email && <span>{formData.personalInfo.email}</span>}
                {formData.personalInfo.phone && <span>{formData.personalInfo.phone}</span>}
                {formData.personalInfo.location && <span>{formData.personalInfo.location}</span>}
              </div>
              <div className="mt-3">
                <button onClick={suggestSkillsFromExperience} disabled={isSuggesting} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#27e3e3] text-black hover:bg-[#1fd1d1]">
                  <Lightbulb className="w-4 h-4" /> {isSuggesting ? 'Analyzing…' : 'Suggest Skills from Experience'}
                </button>
                {suggestedSkills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {suggestedSkills.map((s) => (
                      <button key={s} onClick={() => addSuggestedSkill(s)} className="px-3 py-1 rounded-full bg-[#ecffff] border border-[#c6f7f7] text-sm text-black hover:bg-white">
                        + {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {(formData.personalInfo.linkedin || formData.personalInfo.portfolio) && (
                <div className="flex flex-wrap justify-center gap-4 mt-2 text-blue-600">
                  {formData.personalInfo.linkedin && <span>{formData.personalInfo.linkedin}</span>}
                  {formData.personalInfo.portfolio && <span>{formData.personalInfo.portfolio}</span>}
                </div>
              )}
            </div>

            {/* Summary */}
            {formData.personalInfo.summary && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b-2 border-blue-500 pb-1">
                  Professional Summary
                </h2>
                <p className="text-gray-700 leading-relaxed">{formData.personalInfo.summary}</p>
              </div>
            )}

            {/* Experience */}
            {formData.experience.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b-2 border-blue-500 pb-1">
                  Professional Experience
                </h2>
                {formData.experience.map((exp, index) => (
                  <div key={index} className="mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                        <p className="text-blue-600 font-medium">{exp.company}</p>
                      </div>
                      <span className="text-gray-500 text-sm">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 mt-2 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {formData.education.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b-2 border-blue-500 pb-1">
                  Education
                </h2>
                {formData.education.map((edu, index) => (
                  <div key={index} className="mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                        <p className="text-blue-600 font-medium">{edu.institution}</p>
                        {edu.field && <p className="text-gray-600">{edu.field}</p>}
                      </div>
                      <div className="text-right text-gray-500 text-sm">
                        <p>{edu.startYear} - {edu.endYear}</p>
                        {edu.gpa && <p>GPA: {edu.gpa}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {formData.skills.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b-2 border-blue-500 pb-1">
                  Skills
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {formData.skills.map((skill, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-medium text-gray-800">{skill.name}</div>
                      <div className="text-sm text-gray-600">{skill.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#27e3e3] to-[#aef7f7] py-8 pt-24">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/70 text-black px-4 py-1 rounded-full text-sm font-medium shadow-sm">
            <Sparkles className="w-4 h-4" /> AI-Assisted Resume Builder
          </div>
          <h1 className="text-4xl font-extrabold text-black mt-3">Create Your Perfect Resume</h1>
          <p className="text-black/70">Guided steps, live preview, and smart helpers — no external APIs required.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-4">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                    isActive ? 'bg-black text-white' : 
                    isCompleted ? 'bg-[#27e3e3] text-black' : 
                    'bg-white text-black border border-gray-200'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    isActive ? 'text-black' : 'text-black/70'
                  }`}>
                    {step.title}
                  </span>
                  {step.id < steps.length && (
                    <ChevronRight className="w-4 h-4 text-black/40 ml-4" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 border border-white/60">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Personal Information</h2>
                <button onClick={generateSmartSummary} disabled={isSummarizing} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white disabled:opacity-50">
                  <Wand2 className="w-4 h-4" /> {isSummarizing ? 'Generating…' : 'Smart Summary'}
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                  value={formData.personalInfo.fullName}
                  onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                  value={formData.personalInfo.email}
                  onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                  value={formData.personalInfo.phone}
                  onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                  value={formData.personalInfo.location}
                  onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                />
                <input
                  type="url"
                  placeholder="LinkedIn Profile"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                  value={formData.personalInfo.linkedin}
                  onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                />
                <input
                  type="url"
                  placeholder="Portfolio Website"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                  value={formData.personalInfo.portfolio}
                  onChange={(e) => handleInputChange('personalInfo', 'portfolio', e.target.value)}
                />
              </div>
              
              <textarea
                placeholder="Professional Summary (optional)"
                rows="4"
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                value={formData.personalInfo.summary}
                onChange={(e) => handleInputChange('personalInfo', 'summary', e.target.value)}
              />

              {/* Template Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Choose Template</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.template === template.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleInputChange('', 'template', template.id)}
                    >
                      <h4 className="font-medium text-gray-800">{template.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Work Experience</h2>
                <button
                  onClick={addExperience}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
                >
                  <Plus className="w-4 h-4" />
                  Add Experience
                </button>
              </div>

              {formData.experience.map((exp, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-medium">Experience #{index + 1}</h3>
                    <button
                      onClick={() => removeItem('experience', index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      placeholder="Company Name"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={exp.company}
                      onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="Job Title"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={exp.position}
                      onChange={(e) => handleInputChange('experience', 'position', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="Start Date (e.g., Jan 2020)"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={exp.startDate}
                      onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)}
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="End Date"
                        className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                        value={exp.endDate}
                        onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)}
                        disabled={exp.current}
                      />
                      <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={exp.current}
                          onChange={(e) => handleInputChange('experience', 'current', e.target.checked, index)}
                        />
                        Current
                      </label>
                    </div>
                  </div>
                  
                  <textarea
                    placeholder="Job description and achievements"
                    rows="3"
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                    value={exp.description}
                    onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                  />
                </div>
              ))}

              {formData.experience.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Briefcase className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>No work experience added yet. Click "Add Experience" to get started.</p>
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Education</h2>
                <button
                  onClick={addEducation}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
                >
                  <Plus className="w-4 h-4" />
                  Add Education
                </button>
              </div>

              {formData.education.map((edu, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-medium">Education #{index + 1}</h3>
                    <button
                      onClick={() => removeItem('education', index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Institution Name"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={edu.institution}
                      onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="Degree/Certificate"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={edu.degree}
                      onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="Field of Study"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={edu.field}
                      onChange={(e) => handleInputChange('education', 'field', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="GPA (optional)"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={edu.gpa}
                      onChange={(e) => handleInputChange('education', 'gpa', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="Start Year"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={edu.startYear}
                      onChange={(e) => handleInputChange('education', 'startYear', e.target.value, index)}
                    />
                    <input
                      type="text"
                      placeholder="End Year"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={edu.endYear}
                      onChange={(e) => handleInputChange('education', 'endYear', e.target.value, index)}
                    />
                  </div>
                </div>
              ))}

              {formData.education.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <GraduationCap className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>No education added yet. Click "Add Education" to get started.</p>
                </div>
              )}
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Skills</h2>
                <button
                  onClick={addSkill}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
                >
                  <Plus className="w-4 h-4" />
                  Add Skill
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.skills.map((skill, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Skill name"
                      className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={skill.name}
                      onChange={(e) => handleInputChange('skills', 'name', e.target.value, index)}
                    />
                    <select
                      className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
                      value={skill.level}
                      onChange={(e) => handleInputChange('skills', 'level', e.target.value, index)}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                    <button
                      onClick={() => removeItem('skills', index)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {formData.skills.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Code className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>No skills added yet. Click "Add Skill" to get started.</p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex gap-4">
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#27e3e3] text-black rounded-full hover:bg-[#1fd1d1]"
              >
                <Eye className="w-4 h-4" />
                Preview Resume
              </button>
              
              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleGenerate}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-black/90"
                >
                  <Download className="w-4 h-4" />
                  Generate Resume
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Generate;