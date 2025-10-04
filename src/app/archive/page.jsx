"use client";
import "./archive.css";
import { useRef } from "react";

import Copy from "@/components/Copy/Copy";
import Footer from "@/components/Footer/Footer";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Services = () => {
  const servicesRef = useRef(null);

  useGSAP(() => {
    const serviceItems = servicesRef.current.querySelectorAll(".service-item");
    
    serviceItems.forEach((item, index) => {
      gsap.set(item, { y: 50, opacity: 0 });
      gsap.to(item, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.5 + index * 0.1,
        ease: "power3.out",
      });
    });
  }, { scope: servicesRef });

  return (
    <div className="services-page" ref={servicesRef}>
      <div className="services-hero">
        <Copy delay={0.5}>
          <h1 className="caps">Our Services</h1>
        </Copy>
      </div>

      <div className="services-content">
        <div className="service-item">
          <Copy delay={0.6}>
            <h2>Market Intelligence</h2>
            <p>
              Deep-dive market analysis and competitive intelligence to identify
              opportunities and strategic positioning recommendations for your
              organization.
            </p>
            <ul>
              <li>Strategic positioning recommendations</li>
              <li>Market opportunity identification</li>
              <li>Industry trend analysis</li>
              <li>Competitive landscape mapping</li>
            </ul>
          </Copy>
        </div>

        <div className="service-item">
          <Copy delay={0.7}>
            <h2>Data Analytics</h2>
            <p>
              Advanced analytics and business intelligence solutions that
              transform raw data into actionable insights for strategic
              decision-making.
            </p>
            <ul>
              <li>Advanced analytics solutions</li>
              <li>Data-driven insights</li>
              <li>Performance monitoring and optimization</li>
              <li>Custom dashboard development</li>
            </ul>
          </Copy>
        </div>

        <div className="service-item">
          <Copy delay={0.8}>
            <h2>Strategic Dashboards</h2>
            <p>
              Real-time insights and performance monitoring platforms that
              provide executive-level intelligence for informed decision-making.
            </p>
            <ul>
              <li>Real-time insights and monitoring</li>
              <li>Strategic initiative tracking</li>
              <li>KPI monitoring and reporting</li>
              <li>Executive-level intelligence platforms</li>
            </ul>
          </Copy>
        </div>

        <div className="service-item">
          <Copy delay={0.9}>
            <h2>Media Partnerships</h2>
            <p>
              Strategic media partnerships and thought leadership development
              to build industry recognition and credibility for your organization.
            </p>
            <ul>
              <li>Strategic media partnerships</li>
              <li>Industry recognition and credibility building</li>
              <li>Content strategy and positioning</li>
              <li>Thought leadership platform development</li>
            </ul>
          </Copy>
        </div>
      </div>

      <div className="services-process">
        <Copy delay={1.0}>
          <h2>Our Strategic Process</h2>
        </Copy>
        
        <div className="process-steps">
          <div className="process-step">
            <Copy delay={1.1}>
              <h3>1. Discovery & Analysis</h3>
              <p>Comprehensive analysis of your business landscape, challenges, and opportunities.</p>
              <span className="duration">1-2 weeks</span>
            </Copy>
          </div>

          <div className="process-step">
            <Copy delay={1.2}>
              <h3>2. Intelligence Gathering</h3>
              <p>Advanced research and data collection using cutting-edge methodologies.</p>
              <span className="duration">2-3 weeks</span>
            </Copy>
          </div>

          <div className="process-step">
            <Copy delay={1.3}>
              <h3>3. Strategic Planning</h3>
              <p>Development of actionable strategies and recommendations tailored to your goals.</p>
              <span className="duration">1-2 weeks</span>
            </Copy>
          </div>

          <div className="process-step">
            <Copy delay={1.4}>
              <h3>4. Implementation & Monitoring</h3>
              <p>Support for strategy implementation with ongoing monitoring and optimization.</p>
              <span className="duration">Ongoing</span>
            </Copy>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
