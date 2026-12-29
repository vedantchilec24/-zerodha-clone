import Navbar from './components/Navbar';
import Footer from './Footer';

import About from './pages/About';
import Products from './pages/Products';
import Pricing from './pages/Pricing';
import Signup from './pages/Signup';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';

import { Routes, Route, Navigate } from 'react-router-dom';

import {
  FaChartLine,
  FaArrowRight,
  FaShieldAlt,
  FaRupeeSign,
  FaCoins,
  FaFileInvoice,
  FaExchangeAlt
} from 'react-icons/fa';

// PROTECTED ROUTE
function ProtectedRoute({ children }) {
  const user = localStorage.getItem('user');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// HOME PAGE
function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 hero-content">

              <span className="hero-badge">
                India's Trusted Investment Platform
              </span>

              <h1>Invest in <span>Everything.</span></h1>

              <p className="hero-description">
                Online platform to invest in stocks, mutual funds,
                ETFs and more. Simple, secure and affordable investing
                starts here.
              </p>

              <div className="hero-buttons">
                <a href="/signup" className="hero-btn">
                  Open Free Account <FaArrowRight />
                </a>
              </div>

              <div className="hero-features">
                <div><FaShieldAlt /><span>Secure Platform</span></div>
                <div><FaRupeeSign /><span>Low Brokerage</span></div>
              </div>

            </div>

            <div className="col-lg-6">
              <div className="hero-visual">

                <div className="visual-top">
                  <div>
                    <span className="visual-label">Portfolio Value</span>
                    <h2>₹ 5,48,250</h2>
                    <span className="profit">+12.45% Today</span>
                  </div>

                  <div className="chart-icon">
                    <FaChartLine />
                  </div>
                </div>

                <div className="chart-area">
                  <div className="chart-line"></div>

                  <div className="chart-bottom">
                    <span>MON</span>
                    <span>TUE</span>
                    <span>WED</span>
                    <span>THU</span>
                    <span>FRI</span>
                  </div>
                </div>

                <div className="investment-card">
                  <div>
                    <strong>Smart Investing</strong>
                    <p>Build your financial future</p>
                  </div>
                  <FaArrowRight />
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="container">

          <div className="about-heading">
            <span>ABOUT OUR PLATFORM</span>
            <h2>Investing Made Easy for Everyone.</h2>
            <p>
              We believe investing should be simple, transparent
              and accessible to everyone.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="about-card">
                <div className="about-number">01</div>
                <h3>Simple Investing</h3>
                <p>
                  Start your investment journey with an easy
                  and user-friendly platform.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-card">
                <div className="about-number">02</div>
                <h3>Low Cost</h3>
                <p>
                  Explore affordable investment options with
                  transparent pricing information.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-card">
                <div className="about-number">03</div>
                <h3>Technology First</h3>
                <p>
                  Use modern technology to manage and track
                  your investments.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section" id="products">
        <div className="container">

          <div className="products-heading">
            <span>OUR PRODUCTS</span>
            <h2>Investment Options for Everyone.</h2>
            <p>
              Explore different investment products
              and choose what suits your financial goals.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-6 col-lg-3">
              <div className="product-card">
                <div className="product-icon"><FaChartLine /></div>
                <h3>Stocks</h3>
                <p>
                  Invest in shares of listed companies and
                  explore the stock market.
                </p>
                <a href="/products" className="product-link">
                  Explore More <FaArrowRight />
                </a>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="product-card">
                <div className="product-icon"><FaCoins /></div>
                <h3>Mutual Funds</h3>
                <p>
                  Explore mutual fund investment options
                  for different financial goals.
                </p>
                <a href="/products" className="product-link">
                  Explore More <FaArrowRight />
                </a>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="product-card">
                <div className="product-icon"><FaFileInvoice /></div>
                <h3>IPO</h3>
                <p>
                  Learn about upcoming public issues and
                  explore IPO opportunities.
                </p>
                <a href="/products" className="product-link">
                  Explore More <FaArrowRight />
                </a>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="product-card">
                <div className="product-icon"><FaExchangeAlt /></div>
                <h3>Futures & Options</h3>
                <p>
                  Explore derivative market products and
                  understand their features.
                </p>
                <a href="/products" className="product-link">
                  Explore More <FaArrowRight />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="pricing-section" id="pricing">
        <div className="container">

          <div className="pricing-heading">
            <span>OUR PRICING</span>
            <h2>Simple and Transparent Pricing.</h2>
            <p>Choose a plan that matches your investment journey.</p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="pricing-card">
                <h3>Free</h3>
                <h2>₹0<span>/month</span></h2>
                <p>Perfect for beginners.</p>
                <ul>
                  <li>Basic Platform Access</li>
                  <li>Stock Market Updates</li>
                  <li>Portfolio Tracking</li>
                  <li>Basic Support</li>
                </ul>
                <a href="/signup" className="pricing-btn">
                  Get Started
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="pricing-card popular">
                <div className="popular-badge">Most Popular</div>
                <h3>Pro</h3>
                <h2>₹499<span>/month</span></h2>
                <p>For active investors.</p>
                <ul>
                  <li>All Free Features</li>
                  <li>Advanced Charts</li>
                  <li>Market Analysis</li>
                  <li>Priority Support</li>
                </ul>
                <a href="/signup" className="pricing-btn">
                  Get Started
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="pricing-card">
                <h3>Premium</h3>
                <h2>₹999<span>/month</span></h2>
                <p>For professional users.</p>
                <ul>
                  <li>All Pro Features</li>
                  <li>Advanced Insights</li>
                  <li>Detailed Reports</li>
                  <li>Premium Support</li>
                </ul>
                <a href="/signup" className="pricing-btn">
                  Get Started
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="education-section" id="education">
        <div className="container">

          <div className="education-heading">
            <span>LEARN WITH US</span>
            <h2>Learn. Understand. Invest.</h2>
            <p>
              Improve your financial knowledge with simple
              and useful learning resources.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="education-card">
                <div className="education-number">01</div>
                <h3>Beginner's Guide</h3>
                <p>
                  Learn the basics of the stock market,
                  shares and investing.
                </p>
                <a href="/education">
                  Learn More <FaArrowRight />
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="education-card">
                <div className="education-number">02</div>
                <h3>Trading & Investing</h3>
                <p>
                  Understand trading concepts, market
                  movements and investment strategies.
                </p>
                <a href="/education">
                  Learn More <FaArrowRight />
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="education-card">
                <div className="education-number">03</div>
                <h3>Financial Education</h3>
                <p>
                  Build financial awareness and understand
                  the importance of long-term planning.
                </p>
                <a href="/education">
                  Learn More <FaArrowRight />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

// MAIN APP
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;