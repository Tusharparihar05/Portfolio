import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code2, CheckCircle, XCircle } from 'lucide-react';
import '../styles/Contact.css';
import { submitContactForm } from '../services/api';

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [submitMessage, setSubmitMessage] = useState('');
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    return () => {
      if (contactRef.current) {
        observer.unobserve(contactRef.current);
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      const res = await submitContactForm({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'Portfolio Contact',
        message: formData.message,
      });

      setSubmitStatus('success');
      setSubmitMessage(res.message);
      setFormData({ name: '', email: '', subject: '', message: '' });

    } catch (err: unknown) {
      setSubmitStatus('error');
      setSubmitMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);

      // Auto-clear message after 6 seconds
      setTimeout(() => {
        setSubmitStatus(null);
        setSubmitMessage('');
      }, 6000);
    }
  };

  return (
    <div className={`contact ${isVisible ? 'visible' : ''}`} ref={contactRef}>
      <div className="contact-container">
        <div className="section-header-center">
          <span className="section-eyebrow">06 · Let&apos;s Connect</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-subtitle">Let&apos;s build something impactful together</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-intro">
              I&apos;m a final-year B.Tech CSE student at JKLU specializing in full-stack development.
              Open to full-time SDE / Full-Stack roles, freelance collaborations, and exciting product builds!
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:tusharparihar0408@gmail.com">tusharparihar0408@gmail.com</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919772798837">+91 9772798837</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Jaipur, Rajasthan, India</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/Tusharparihar05" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                <Github size={22} />
              </a>
              <a href="https://leetcode.com/u/tusharparihar45/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LeetCode">
                <Code2 size={22} />
              </a>
              <a href="https://www.linkedin.com/in/tushar-parihar-4735b2350/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Internship Opportunity / Project Collab..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="btn-loading">
                    <span className="spinner" /> Sending...
                  </span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={20} />
                  </>
                )}
              </button>

              {/* Success / Error message */}
              {submitStatus && (
                <div className={`submit-message ${submitStatus}`}>
                  {submitStatus === 'success' ? (
                    <CheckCircle size={20} />
                  ) : (
                    <XCircle size={20} />
                  )}
                  <span>{submitMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;