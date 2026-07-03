import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingBag, Store, Users, Shield, Star, Mail,
  Phone, MapPin, Send, ChevronRight, Package,
  TrendingUp, Award, Heart, ArrowRight
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function LandingPage() {
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setContactForm({ ...contactForm, [k]: e.target.value });

  const handleContact = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill all required fields'); return;
    }
    setSending(true);
    setTimeout(() => {
      toast.success('Message sent! We will get back to you soon. 😊');
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setSending(false);
    }, 1500);
  };

  const stats = [
    { value: '500+', label: 'Happy Customers' },
    { value: '50+', label: 'Trusted Vendors' },
    { value: '1000+', label: 'Products Listed' },
    { value: '99%', label: 'Satisfaction Rate' },
  ];

  const features = [
    { icon: Store, title: 'Multi-Vendor Platform', desc: 'Multiple vendors selling quality products under one roof', color: '#1a56db' },
    { icon: Shield, title: 'Secure Payments', desc: 'Your transactions are safe and encrypted', color: '#7c3aed' },
    { icon: TrendingUp, title: 'Real-time Tracking', desc: 'Track your orders from placement to delivery', color: '#059669' },
    { icon: Award, title: 'Quality Assured', desc: 'All vendors are verified and approved by our team', color: '#f59e0b' },
    { icon: Heart, title: 'Customer First', desc: 'Dedicated support to resolve any issues quickly', color: '#ef4444' },
    { icon: Package, title: 'Fast Delivery', desc: 'Quick and reliable delivery to your doorstep', color: '#06b6d4' },
  ];

  const team = [
    { name: 'Mohit Singh', role: 'Founder & CEO', avatar: 'R', color: '#1a56db' },
    { name: 'Neha Sharma', role: 'Head of Operations', avatar: 'P', color: '#7c3aed' },
    { name: 'Rajat Mittal', role: 'Tech Lead', avatar: 'A', color: '#059669' },
    { name: 'Nandita Gupta', role: 'Customer Success', avatar: 'N', color: '#f59e0b' },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#f9fafb', minHeight: '100vh' }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #e5e7eb', padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#1a56db', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16 }}>F</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#111827' }}>FutureMart</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <a href="#about" style={{ padding: '8px 16px', fontSize: 14, fontWeight: 500, color: '#6b7280', textDecoration: 'none' }}
            onMouseEnter={e => e.target.style.color = '#1a56db'}
            onMouseLeave={e => e.target.style.color = '#6b7280'}>About</a>
          <a href="#contact" style={{ padding: '8px 16px', fontSize: 14, fontWeight: 500, color: '#6b7280', textDecoration: 'none' }}
            onMouseEnter={e => e.target.style.color = '#1a56db'}
            onMouseLeave={e => e.target.style.color = '#6b7280'}>Contact</a>
          <button onClick={() => navigate('/login')} style={{
            padding: '8px 20px', background: '#1a56db', color: 'white',
            border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600,
            cursor: 'pointer', transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.target.style.filter = 'brightness(0.9)'}
            onMouseLeave={e => e.target.style.filter = ''}>
            Login
          </button>
          <button onClick={() => navigate('/register')} style={{
            padding: '8px 20px', background: 'transparent', color: '#1a56db',
            border: '1px solid #1a56db', borderRadius: 8, fontSize: 14, fontWeight: 600,
            cursor: 'pointer', transition: 'all 0.2s',
          }}>
            Register
          </button>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section style={{
        background: 'linear-gradient(135deg, #1a56db 0%, #1e3a8a 60%, #312e81 100%)',
        padding: '100px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.15)', padding: '6px 16px', borderRadius: 20, marginBottom: 20 }}>
            <Star size={14} color="#fbbf24" fill="#fbbf24" />
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>India's Growing Multi-Vendor Platform</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 52, fontWeight: 700, color: 'white', lineHeight: 1.2, marginBottom: 20 }}>
            Welcome to <br />FutureMart
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 36 }}>
            A powerful multi-vendor marketplace connecting customers with trusted vendors. Shop smarter, sell better.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/register')} style={{
              padding: '13px 28px', background: 'white', color: '#1a56db',
              border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              transition: 'all 0.2s', boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = ''}>
              Get Started <ArrowRight size={16} />
            </button>
            <button onClick={() => navigate('/login')} style={{
              padding: '13px 28px', background: 'rgba(255,255,255,0.15)',
              color: 'white', border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}>
              Login to Shop
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: 'white', padding: '48px 40px', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#1a56db', fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
              <div style={{ fontSize: 14, color: '#6b7280', marginTop: 6, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── About Us ── */}
      <section id="about" style={{ padding: '80px 40px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#1a56db', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>About Us</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: '#111827', marginBottom: 14 }}>Who We Are</h2>
          <p style={{ fontSize: 16, color: '#6b7280', maxWidth: 600, margin: '0 auto', lineHeight: 1.8 }}>
            FutureMart is a next-generation multi-vendor e-commerce platform built to empower small businesses and provide customers with the best shopping experience.
          </p>
        </div>

        {/* Features grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 72 }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: 'white', border: '1px solid #e5e7eb', borderRadius: 14,
              padding: '24px', transition: 'all 0.2s', cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = ''; }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 12, background: f.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <f.icon size={22} style={{ color: f.color }} />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', marginBottom: 72 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#1a56db', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Our Story</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700, color: '#111827', marginBottom: 16 }}>Building the Future of Commerce</h2>
            <p style={{ fontSize: 15, color: '#6b7280', lineHeight: 1.8, marginBottom: 14 }}>
              Founded in 2024, FutureMart was born out of a simple idea — make it easy for anyone to sell online and for everyone to shop with confidence.
            </p>
            <p style={{ fontSize: 15, color: '#6b7280', lineHeight: 1.8, marginBottom: 24 }}>
              We provide vendors with powerful tools to manage their products, orders, and inventory — while giving customers a seamless, secure shopping experience.
            </p>
            <button onClick={() => navigate('/register')} style={{
              padding: '10px 22px', background: '#1a56db', color: 'white',
              border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600,
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              Join Us Today <ChevronRight size={16} />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { label: 'Vendors Onboarded', value: '50+', color: '#1a56db' },
              { label: 'Orders Processed', value: '2000+', color: '#7c3aed' },
              { label: 'Cities Covered', value: '30+', color: '#059669' },
              { label: 'Products Listed', value: '1000+', color: '#f59e0b' },
            ].map((s, i) => (
              <div key={i} style={{ background: s.color + '08', border: `1px solid ${s.color}20`, borderRadius: 12, padding: '20px', textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#1a56db', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Our Team</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700, color: '#111827', marginBottom: 8 }}>Meet the People Behind FutureMart</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {team.map((t, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 14, padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: t.color + '20', border: `2px solid ${t.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontSize: 22, fontWeight: 700, color: t.color }}>{t.avatar}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 4 }}>{t.name}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{t.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact Us ── */}
      <section id="contact" style={{ background: 'white', padding: '80px 40px', borderTop: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#1a56db', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Contact Us</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: '#111827', marginBottom: 12 }}>Get In Touch</h2>
            <p style={{ fontSize: 15, color: '#6b7280', maxWidth: 500, margin: '0 auto' }}>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 48 }}>
            {/* Contact info */}
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 24 }}>Contact Information</h3>
              {[
                { icon: Mail, label: 'Email', value: 'ms7052127@gmail.com', color: '#1a56db' },
                { icon: Phone, label: 'Phone', value: '+91 7452011387', color: '#7c3aed' },
                { icon: MapPin, label: 'Address', value: '49 kalindi vihar, Agra, Uttar Pradesh 282006', color: '#059669' },
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 24 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: c.color + '12', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <c.icon size={18} style={{ color: c.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: '#9ca3af', fontWeight: 600, marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>{c.value}</div>
                  </div>
                </div>
              ))}

              {/* Business hours */}
              <div style={{ background: '#f9fafb', borderRadius: 12, padding: '16px 18px', marginTop: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 10 }}>Business Hours</div>
                {[
                  { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
                  { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
                  { day: 'Sunday', time: 'Closed' },
                ].map((h, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6b7280', marginBottom: 6 }}>
                    <span>{h.day}</span>
                    <span style={{ fontWeight: 600, color: h.time === 'Closed' ? '#ef4444' : '#059669' }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <form onSubmit={handleContact} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[
                  { label: 'Your Name *', key: 'name', placeholder: 'John Doe' },
                  { label: 'Email Address *', key: 'email', placeholder: 'john@example.com' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{f.label}</label>
                    <input value={contactForm[f.key]} onChange={set(f.key)} placeholder={f.placeholder} style={{
                      width: '100%', padding: '10px 12px', border: '1px solid #d1d5db',
                      borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: "'DM Sans', sans-serif",
                      transition: 'border 0.2s', boxSizing: 'border-box',
                    }}
                      onFocus={e => e.target.style.borderColor = '#1a56db'}
                      onBlur={e => e.target.style.borderColor = '#d1d5db'}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Subject</label>
                <input value={contactForm.subject} onChange={set('subject')} placeholder="How can we help?" style={{
                  width: '100%', padding: '10px 12px', border: '1px solid #d1d5db',
                  borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box',
                }}
                  onFocus={e => e.target.style.borderColor = '#1a56db'}
                  onBlur={e => e.target.style.borderColor = '#d1d5db'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Message *</label>
                <textarea value={contactForm.message} onChange={set('message')} rows={5} placeholder="Write your message here..." style={{
                  width: '100%', padding: '10px 12px', border: '1px solid #d1d5db',
                  borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: "'DM Sans', sans-serif",
                  resize: 'vertical', boxSizing: 'border-box',
                }}
                  onFocus={e => e.target.style.borderColor = '#1a56db'}
                  onBlur={e => e.target.style.borderColor = '#d1d5db'}
                />
              </div>

              <button type="submit" disabled={sending} style={{
                padding: '12px 28px', background: '#1a56db', color: 'white',
                border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600,
                cursor: sending ? 'not-allowed' : 'pointer', display: 'flex',
                alignItems: 'center', gap: 8, opacity: sending ? 0.7 : 1,
                transition: 'all 0.2s', alignSelf: 'flex-start',
              }}
                onMouseEnter={e => { if (!sending) e.currentTarget.style.filter = 'brightness(0.9)'; }}
                onMouseLeave={e => e.currentTarget.style.filter = ''}
              >
                <Send size={16} />
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#111827', color: 'white', padding: '40px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: '#1a56db', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>F</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>FutureMart</span>
        </div>
        <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 16 }}>Empowering vendors. Delighting customers.</p>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 20 }}>
          {['Home', 'About', 'Contact', 'Login', 'Register'].map(link => (
            <a key={link} href={link === 'Home' ? '#' : link === 'About' ? '#about' : link === 'Contact' ? '#contact' : `/${link.toLowerCase()}`}
              style={{ fontSize: 13, color: '#9ca3af', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'white'}
              onMouseLeave={e => e.target.style.color = '#9ca3af'}
            >{link}</a>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #374151', paddingTop: 20, fontSize: 12, color: '#6b7280' }}>
          © 2026 FutureMart. All rights reserved. | Made with ❤️ by Mohit Singh
        </div>
      </footer>
    </div>
  );
}
