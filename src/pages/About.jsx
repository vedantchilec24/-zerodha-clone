import React from 'react';
import {
  FaChartLine,
  FaUsers,
  FaShieldAlt,
  FaRocket
} from 'react-icons/fa';

function About() {
  return (
    <div className="about-page">

      <section className="about-hero text-center py-5">
        <div className="container">
          <h1>About Zerodha</h1>
          <p>
            Making investing simple, affordable and accessible
            for everyone.
          </p>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-4">

          <div className="col-md-6">
            <h2>Who We Are</h2>

            <p>
              Zerodha is an online platform designed to make
              investing and trading easier for everyone.
            </p>

            <p>
              Our goal is to provide simple technology,
              transparent pricing and a better investment
              experience.
            </p>
          </div>

          <div className="col-md-6">
            <div className="about-image-box">
              <FaChartLine />
              <h3>Smart Investing</h3>
              <p>Invest with confidence.</p>
            </div>
          </div>

        </div>
      </section>

      <section className="container py-5">
        <h2 className="text-center mb-5">Our Values</h2>

        <div className="row g-4">

          <div className="col-md-3">
            <div className="value-card">
              <FaUsers />
              <h5>Customer First</h5>
              <p>Our customers are our priority.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="value-card">
              <FaShieldAlt />
              <h5>Transparency</h5>
              <p>Simple and transparent services.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="value-card">
              <FaRocket />
              <h5>Innovation</h5>
              <p>Technology for better investing.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="value-card">
              <FaChartLine />
              <h5>Growth</h5>
              <p>Helping people grow financially.</p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;