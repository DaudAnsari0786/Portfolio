import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaFacebookF,
  FaUser,
  FaCommentDots,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject || 'No Subject',
      time: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      message: formData.message,
      to_email: 'daudansari6472@gmail.com',
    };

    emailjs
      .send(
        'service_nccbhc5',
        'template_27bi34s',
        templateParams,
        'Y-Nw-xMFUJva95ZB-'
      )
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(null), 4000);
      })
      .catch((err) => {
        console.error('FAILED...', err);
        setStatus('error');
        setTimeout(() => setStatus(null), 4000);
      });
  };

  const contactInfo = [
    {
      id: 1,
      title: 'Email',
      value: 'daudansari6472@gmail.com',
      icon: <FaEnvelope />,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      id: 2,
      title: 'Phone',
      value: '+91 9026350956',
      icon: <FaPhoneAlt />,
      color: 'text-green-500',
      bg: 'bg-green-500/10',
    },
    {
      id: 3,
      title: 'Location',
      value: 'Azamgarh, India',
      icon: <FaMapMarkerAlt />,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
    {
      id: 4,
      title: 'Availability',
      value: 'Mon - Sat, 9 AM - 6 PM',
      icon: <FaClock />,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
  ];

  const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com/DaudAnsari0786' },
    {
      icon: <FaLinkedin />,
      href: 'https://www.linkedin.com/in/abu-bakar-ansari-798717436',
    },
    { icon: <FaTwitter />, href: 'https://x.com/daudansari6472' },
    {
      icon: <FaFacebookF />,
      href: 'https://www.facebook.com/kameena.ladka.549221',
    },
  ];

  return (
    <section className="py-24 px-4 bg-[#111827] min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-blue-900/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            Get In <span className="section-gradient-text">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a question or want to work together? Drop me a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Contact Info */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info) => (
                <div
                  key={info.id}
                  className="p-6 rounded-2xl bg-[#1F2937] border border-gray-800 shadow-lg hover:border-blue-500/40 transition-colors duration-200 group"
                >
                  <div
                    className={`w-12 h-12 rounded-lg ${info.bg} ${info.color} flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform duration-200`}
                  >
                    {info.icon}
                  </div>
                  <h3 className="text-gray-400 text-sm font-medium mb-1">
                    {info.title}
                  </h3>
                  <p className="text-white font-semibold break-all">
                    {info.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-2xl bg-[#1F2937] border border-gray-800 shadow-lg">
              <h3 className="text-2xl font-bold text-white mb-4">
                Let's Work Together
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I'm currently available for freelance work and open to full-time
                opportunities. If you have a project that needs a creative
                touch, I'd love to hear about it.
              </p>

              <h4 className="text-white font-medium mb-4">Connect with me:</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-[#111827] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#374151] border border-gray-700 transition-colors duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="p-8 rounded-2xl bg-[#1F2937] border border-gray-800 h-full shadow-xl">
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              Send Me a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Name <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <FaUser />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full bg-[#111827] border border-gray-700 text-white rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <FaEnvelope />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-[#111827] border border-gray-700 text-white rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Subject
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <FaCommentDots />
                  </div>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="w-full bg-[#111827] border border-gray-700 text-white rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full bg-[#111827] border border-gray-700 text-white rounded-lg p-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-500 resize-none"
                ></textarea>
              </div>

              {/* Status Feedback */}
              {status === 'success' && (
                <p className="flex items-center justify-center gap-2 text-green-500 text-sm font-medium">
                  <FaCheckCircle /> Message sent successfully!
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center justify-center gap-2 text-red-500 text-sm font-medium">
                  <FaExclamationCircle /> Something went wrong. Please try again.
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 shadow-lg"
              >
                <FaPaperPlane className="text-sm" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;