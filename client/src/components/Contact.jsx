/**
 * Contact.jsx
 * Glassmorphism contact form that POSTs to /api/contact.
 * Uses Axios for the request and react-hot-toast for feedback.
 * Also displays social icon links below the form.
 */
import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from "react-icons/fi";

/* ── Social & Contact links data ── */
const SOCIAL_LINKS = [
    {
        label: "Email",
        href: "mailto:khuzaimamamoon766@gmail.com",
        icon: <FiMail size={20} />,
    },
    {
        label: "Phone: 0323 6874331",
        href: "tel:03236874331",
        icon: <FiPhone size={20} />,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/khuzaima-mamoon-759357277/",
        icon: <FiLinkedin size={20} />,
    },
    {
        label: "GitHub",
        href: "https://github.com/KhuzaimaMamoon",
        icon: <FiGithub size={20} />,
    },
];

/* ── Initial form state ── */
const INITIAL_FORM = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

/* ── Reusable input field component ── */
const Field = ({ id, label, type = "text", value, onChange, required, textarea }) => {
    const baseClass =
        "w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-200 resize-none";

    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-white/60 text-xs font-medium uppercase tracking-wider">
                {label}
                {required && <span className="text-white/30 ml-1">*</span>}
            </label>
            {textarea ? (
                <textarea
                    id={id}
                    name={id}
                    rows={5}
                    value={value}
                    onChange={onChange}
                    placeholder={`Your ${label.toLowerCase()}…`}
                    required={required}
                    className={baseClass}
                />
            ) : (
                <input
                    id={id}
                    name={id}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={`Your ${label.toLowerCase()}…`}
                    required={required}
                    className={baseClass}
                />
            )}
        </div>
    );
};

const Contact = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [loading, setLoading] = useState(false);

    /* Generic change handler for all fields */
    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    /* Form submission: POST to /api/contact */
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic client-side validation
        if (!form.name || !form.email || !form.subject || !form.message) {
            toast.error("Please fill in all required fields.");
            return;
        }

        setLoading(true);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || "";
            const { data } = await axios.post(`${apiUrl}/api/contact`, form, {
                timeout: 15000,
            });

            if (data.success) {
                toast.success(data.message || "Message sent! I'll get back to you soon 🚀");
                setForm(INITIAL_FORM); // Reset form on success
            } else {
                toast.error(data.message || "Something went wrong. Please try again.");
            }
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                "Failed to send message. Please reach out directly via email.";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="section-container">
            {/* ── Section Header ── */}
            <div className="text-center mb-16">
                <span className="section-tag">Let's talk</span>
                <h2 className="section-title">Get In Touch</h2>
                <div className="section-divider" />
                <p className="section-subtitle mt-4">
                    Have a project in mind or just want to say hi? Drop me a message.
                </p>
            </div>

            <div className="max-w-2xl mx-auto">
                {/* ── Contact Form card ── */}
                <motion.div
                    className="glass-card p-8 mb-10"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                        {/* Name & Email row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field
                                id="name"
                                label="Name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                            <Field
                                id="email"
                                label="Email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Subject */}
                        <Field
                            id="subject"
                            label="Subject"
                            value={form.subject}
                            onChange={handleChange}
                            required
                        />

                        {/* Message */}
                        <Field
                            id="message"
                            label="Message"
                            value={form.message}
                            onChange={handleChange}
                            required
                            textarea
                        />

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary justify-center mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    Sending…
                                </>
                            ) : (
                                <>
                                    <FiSend size={15} />
                                    Send Message
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>

                {/* ── Social Links ── */}
                <motion.div
                    className="flex items-center justify-center gap-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    {SOCIAL_LINKS.map(({ label, href, icon }) => (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith("mailto") ? "_self" : "_blank"}
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="flex flex-col items-center gap-2 text-white/40 hover:text-white transition-all duration-300 group"
                        >
                            <span className="p-3 rounded-xl border border-white/[0.07] group-hover:border-white/20 group-hover:bg-white/[0.05] group-hover:shadow-[0_0_16px_rgba(255,255,255,0.1)] transition-all duration-300">
                                {icon}
                            </span>
                            <span className="text-xs">{label}</span>
                        </a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
