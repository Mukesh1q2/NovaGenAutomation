import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NovaGen Automation - Coming Soon',
  description: 'We are working on something amazing. Stay tuned for innovative automation solutions that will transform your business.',
};

'use client';

import { useState, useEffect, useRef } from 'react';

export default function ComingSoonPage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [shapes, setShapes] = useState<Array<{size: number, top: number, left: number, opacity: number}>>([]);
  
  const launchDate = useRef<Date>(new Date());
  const countdownRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize launch date (5 days from now)
  useEffect(() => {
    launchDate.current.setDate(launchDate.current.getDate() + 5);
    
    // Update countdown every second
    countdownRef.current = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate.current.getTime() - now;

      if (distance < 0) {
        if (countdownRef.current) {
          clearInterval(countdownRef.current);
        }
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    // Initialize background shapes
    const newShapes = [];
    for (let i = 0; i < 3; i++) {
      newShapes.push({
        size: Math.random() * 200 + 100,
        top: Math.random() * 100,
        left: Math.random() * 100,
        opacity: Math.random() * 0.2 + 0.05
      });
    }
    setShapes(newShapes);

    // Cleanup function
    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the email to your backend
    console.log(`Email submitted: ${email}`);
    setSubmitted(true);
    setEmail('');
    
    // Reset submission status after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-5 relative overflow-x-hidden">

      
      {/* Background shapes */}
      <div className="bg-shapes absolute top-0 left-0 w-full h-full z-10">
        {shapes.map((shape, index) => (
          <div 
            key={index}
            className="shape absolute rounded-full bg-white bg-opacity-5"
            style={{
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              top: `${shape.top}%`,
              left: `${shape.left}%`,
              opacity: shape.opacity
            }}
          ></div>
        ))}
      </div>
      
      <div 
        className="container max-w-3xl w-full p-10 bg-black bg-opacity-70 rounded-2xl shadow-2xl backdrop-blur-lg z-10"
        style={{
          background: 'rgba(0, 0, 0, 0.7)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div className="logo mb-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
            NovaGen Automation
          </h1>
          <p className="text-xl text-gray-300">Revolutionizing Automation Solutions</p>
        </div>
        
        <div className="content my-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">We're Coming Soon</h2>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Our new website is being crafted with the latest technology to deliver an exceptional experience. 
            Stay tuned for innovative automation solutions that will transform your business.
          </p>
          
          <div className="countdown flex justify-center gap-5 mb-12 flex-wrap">
            <div className="countdown-item bg-white bg-opacity-10 rounded-xl p-5 min-w-[100px] shadow-lg">
              <span className="text-4xl font-bold text-orange-500">
                {timeLeft.days.toString().padStart(2, '0')}
              </span>
              <label className="text-sm text-gray-400 uppercase tracking-wider mt-1 block">Days</label>
            </div>
            <div className="countdown-item bg-white bg-opacity-10 rounded-xl p-5 min-w-[100px] shadow-lg">
              <span className="text-4xl font-bold text-orange-500">
                {timeLeft.hours.toString().padStart(2, '0')}
              </span>
              <label className="text-sm text-gray-400 uppercase tracking-wider mt-1 block">Hours</label>
            </div>
            <div className="countdown-item bg-white bg-opacity-10 rounded-xl p-5 min-w-[100px] shadow-lg">
              <span className="text-4xl font-bold text-orange-500">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </span>
              <label className="text-sm text-gray-400 uppercase tracking-wider mt-1 block">Minutes</label>
            </div>
            <div className="countdown-item bg-white bg-opacity-10 rounded-xl p-5 min-w-[100px] shadow-lg">
              <span className="text-4xl font-bold text-orange-500">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </span>
              <label className="text-sm text-gray-400 uppercase tracking-wider mt-1 block">Seconds</label>
            </div>
          </div>
          
          <div className="email-form my-10">
            <p className="text-lg text-gray-300 mb-5">Be the first to know when we launch</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="px-5 py-4 w-full max-w-md rounded-full bg-white bg-opacity-10 text-white outline-none border border-white border-opacity-20"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:-translate-y-1"
              >
                Notify Me
              </button>
            </form>
            {submitted && (
              <p className="text-green-500 mt-3">Thank you! We'll notify you when we launch.</p>
            )}
          </div>
        </div>
        
        <div className="contact-info mb-10">
          <p className="text-gray-300 mb-2">For business inquiries:</p>
          <p>
            <a 
              href="mailto:info@novagen-automation.com" 
              className="text-orange-500 hover:underline"
            >
              info@novagen-automation.com
            </a>
          </p>
        </div>
        
        <div className="social-links flex justify-center gap-5 mb-10">
          <a href="#" className="social-icon w-12 h-12 rounded-full bg-white bg-opacity-10 flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-600 transition-all duration-300 transform hover:-translate-y-1" title="Facebook">
            <span>fb</span>
          </a>
          <a href="#" className="social-icon w-12 h-12 rounded-full bg-white bg-opacity-10 flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-600 transition-all duration-300 transform hover:-translate-y-1" title="Instagram">
            <span>ig</span>
          </a>
          <a href="#" className="social-icon w-12 h-12 rounded-full bg-white bg-opacity-10 flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-600 transition-all duration-300 transform hover:-translate-y-1" title="Twitter">
            <span>tw</span>
          </a>
          <a href="#" className="social-icon w-12 h-12 rounded-full bg-white bg-opacity-10 flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-600 transition-all duration-300 transform hover:-translate-y-1" title="LinkedIn">
            <span>in</span>
          </a>
        </div>
        
        <footer className="text-gray-500 text-sm">
          <p>&copy; 2025 NovaGen Automation. All rights reserved.</p>
        </footer>
      </div>
      
      <style jsx global>{`
        body {
          background: linear-gradient(135deg, #1a2a6c, #b21f1f, #1a2a6c);
          color: #fff;
          margin: 0;
          padding: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .bg-shapes {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        
        .shape {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
        }
        
        .shape:nth-child(1) {
          width: 200px;
          height: 200px;
          top: 10%;
          left: 5%;
        }
        
        .shape:nth-child(2) {
          width: 150px;
          height: 150px;
          bottom: 15%;
          right: 10%;
        }
        
        .shape:nth-child(3) {
          width: 100px;
          height: 100px;
          top: 40%;
          right: 20%;
        }
        
        @media (max-width: 768px) {
          .countdown {
            flex-wrap: wrap;
            gap: 10px;
          }
          
          .countdown-item {
            min-width: 80px;
            padding: 15px 5px;
          }
          
          .countdown-item span {
            font-size: 2rem;
          }
          
          .email-form form {
            flex-direction: column;
          }
          
          .email-form input {
            width: 100%;
            margin-bottom: 10px;
          }
          
          .email-form button {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
}