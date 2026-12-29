import React from 'react';

import {
  FaCheckCircle,
  FaRocket,
  FaCrown,
  FaStar
} from 'react-icons/fa';

function Pricing() {

  const plans = [
    {
      name: 'Free',
      price: '₹0',
      subtitle: 'Perfect for beginners',
      icon: <FaRocket />,
      features: [
        'Basic Platform Access',
        'Stock Market Updates',
        'Portfolio Tracking',
        'Basic Support'
      ]
    },
    {
      name: 'Pro',
      price: '₹499',
      subtitle: 'For active investors',
      icon: <FaStar />,
      popular: true,
      features: [
        'All Free Features',
        'Advanced Charts',
        'Market Analysis',
        'Priority Support'
      ]
    },
    {
      name: 'Premium',
      price: '₹999',
      subtitle: 'For professional users',
      icon: <FaCrown />,
      features: [
        'All Pro Features',
        'Advanced Insights',
        'Detailed Reports',
        'Premium Support'
      ]
    }
  ];

  return (
    <div className="pricing-page">

      {/* PRICING HERO */}

      <section className="pricing-hero text-center">
        <div className="container">
          <span>OUR PRICING PLANS</span>

          <h1>Simple & Transparent Pricing</h1>

          <p>
            Choose the right plan and explore
            investment tools for your financial journey.
          </p>
        </div>
      </section>

      {/* PRICING CARDS */}

      <section className="container py-5">

        <div className="row g-4">

          {plans.map((plan, index) => (

            <div className="col-lg-4 col-md-6" key={index}>

              <div className={`pricing-page-card ${plan.popular ? 'featured-plan' : ''}`}>

                {plan.popular && (
                  <div className="pricing-popular-badge">
                    Most Popular
                  </div>
                )}

                <div className="pricing-page-icon">
                  {plan.icon}
                </div>

                <h3>{plan.name}</h3>

                <p className="pricing-subtitle">
                  {plan.subtitle}
                </p>

                <h2 className="pricing-amount">
                  {plan.price}
                  <span>/month</span>
                </h2>

                <hr />

                <h5>Plan Features</h5>

                <ul>
                  {plan.features.map((feature, i) => (
                    <li key={i}>
                      <FaCheckCircle />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="/signup" className="pricing-page-btn">
                  Get Started
                </a>

              </div>

            </div>

          ))}

        </div>

        <div className="pricing-note text-center mt-5">
          <p>
            Note: These are sample pricing plans created
            for this educational project.
          </p>
        </div>

      </section>

    </div>
  );
}

export default Pricing;