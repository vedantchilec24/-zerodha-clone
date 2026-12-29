import React from 'react';

import {
  FaChartLine,
  FaCoins,
  FaFileInvoice,
  FaExchangeAlt,
  FaArrowRight
} from 'react-icons/fa';

function Products() {

  const products = [
    {
      icon: <FaChartLine />,
      title: 'Stocks',
      description: 'Invest in shares of listed companies and explore stock market opportunities.',
      features: ['Equity Trading', 'Market Tracking', 'Portfolio Management']
    },
    {
      icon: <FaCoins />,
      title: 'Mutual Funds',
      description: 'Explore mutual funds and build your investment portfolio.',
      features: ['SIP Investment', 'Multiple Funds', 'Long Term Growth']
    },
    {
      icon: <FaFileInvoice />,
      title: 'IPO',
      description: 'Discover initial public offerings and learn about new market listings.',
      features: ['IPO Details', 'Application Tracking', 'Market Information']
    },
    {
      icon: <FaExchangeAlt />,
      title: 'Futures & Options',
      description: 'Explore derivative market products and understand their features.',
      features: ['Futures Trading', 'Options Trading', 'Market Analysis']
    }
  ];

  return (
    <div className="products-page">

      <section className="products-hero text-center">
        <div className="container">
          <span>OUR INVESTMENT PRODUCTS</span>
          <h1>Explore Our Products</h1>
          <p>
            Discover different investment options
            and take control of your financial journey.
          </p>
        </div>
      </section>

      <section className="container py-5">

        <div className="row g-4">

          {products.map((product, index) => (

            <div className="col-md-6" key={index}>

              <div className="products-page-card">

                <div className="products-page-icon">
                  {product.icon}
                </div>

                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <ul>
                  {product.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>

                <a href="/signup">
                  Get Started <FaArrowRight />
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Products;