import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Conatctus = () => {

    const [result, setResult] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setResult("Sending...");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "e8753574-655d-4d3d-88cc-bc1877aeba08",
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    from_name: "Chodyam Contact Form"
                })
            });

            const data = await response.json();

            if (data.success) {
                setResult("Form Submitted Successfully ✅");
                setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                });
            } else {
                console.log(data);
                setResult("Something went wrong ❌");
            }

        } catch (error) {
            console.log(error);
            setResult("Network error ❌");
        }
    };

    return (
        <section id="contact" className="py-20 bg-white scroll-mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
                        Get in Touch
                    </h2>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                        Have questions about Chodyam.Ai? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h3 className="text-2xl font-semibold text-slate-800 mb-6">
                                Contact Information
                            </h3>

                            <div className="space-y-6">

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-green-100 rounded-lg text-green-600">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">Email Us</p>
                                        <p className="text-slate-600">support@chodyam.ai</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">Call Us</p>
                                        <p className="text-slate-600">+91 1234567890</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">Our Location</p>
                                        <p className="text-slate-600">
                                            Mar Thoma College, Kerala, India
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <form onSubmit={onSubmit} className="space-y-6">

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Full Name"
                                required
                                className="w-full px-4 py-3 rounded-xl border"
                            />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email Address"
                                required
                                className="w-full px-4 py-3 rounded-xl border"
                            />

                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Subject"
                                required
                                className="w-full px-4 py-3 rounded-xl border"
                            />

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="4"
                                placeholder="Your message"
                                required
                                className="w-full px-4 py-3 rounded-xl border"
                            />

                            <button
                                type="submit"
                                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2"
                            >
                                <Send size={20} />
                                Send Message
                            </button>

                            <p className="text-sm text-center text-green-600">{result}</p>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Conatctus;