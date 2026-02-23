import React from 'react';
import { Users, Code, Lightbulb, Target, Github, Linkedin, Twitter, Mail } from 'lucide-react';

const About = () => {
    const teamMembers = [
        {
            name: "Creator One",
            role: "Vishnu",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
            description: "Specializes in backend architecture and AI integration logic."
        },
        {
            name: "Creator Two",
            role: "Mohammad Adil",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
            description: "Focused on creating beautiful, intuitive interfaces and user experiences."
        },
        {
            name: "Creator Three",
            role: "Adithyan",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
            description: "Bridge between frontend dynamics and efficient database management."
        },
        {
            name: "Creator Four",
            role: "Abel Reji",
            image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&h=200&auto=format&fit=crop",
            description: "Crafts responsive layouts and ensures high performance across devices."
        }
    ];

    const values = [
        { icon: Target, title: "Our Mission", text: "To simplify learning and teaching through intelligent automation of educational resources." },
        { icon: Lightbulb, title: "Innovation", text: "Leveraging state-of-the-art AI to transform how students and teachers interact with syllabus material." },
        { icon: Code, title: "Excellence", text: "Committed to building robust, accessible, and user-friendly software that empowers communities." }
    ];

    return (
        <section id="about" className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-20 animate-fade-in">
                    <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">About the Project</h2>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                        Revolutionizing Education with <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">Chodyam.Ai</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed">
                        Chodyam.Ai is an advanced AI-driven platform designed to empower educators and students. By automating the generation of high-quality question papers and study notes from syllabus PDFs, we save valuable time and enhance the focused learning process.
                    </p>
                </div>

                {/* Values Section */}
                <div className="grid md:grid-cols-3 gap-10 mb-24">
                    {values.map((v, i) => (
                        <div key={i} className="p-8 bg-blue-50 rounded-3xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-blue-100 group-hover:bg-blue-600 transition-colors">
                                <v.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{v.text}</p>
                        </div>
                    ))}
                </div>

                {/* Team Section */}
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-gray-900 text-3xl font-extrabold mb-4">Meet the Visionaries</h2>
                        <p className="text-gray-600">The passionate team behind the Chodyam.Ai revolution.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="bg-white border border-gray-100 rounded-3xl p-6 text-center shadow-sm hover:shadow-2xl transition-all duration-500 group">
                                <div className="relative mb-6 inline-block">
                                    <div className="absolute inset-0 bg-blue-600 scale-105 rounded-full blur-lg opacity-0 group-hover:opacity-20 transition-opacity"></div>
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                                <p className="text-blue-600 text-sm font-medium mb-4">{member.role}</p>
                                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                                    {member.description}
                                </p>
                                <div className="flex justify-center space-x-3 text-gray-400">
                                    <Github className="w-5 h-5 hover:text-gray-900 cursor-pointer transition-colors" />
                                    <Linkedin className="w-5 h-5 hover:text-blue-700 cursor-pointer transition-colors" />
                                    <Twitter className="w-5 h-5 hover:text-blue-400 cursor-pointer transition-colors" />
                                    <Mail className="w-5 h-5 hover:text-red-500 cursor-pointer transition-colors" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;