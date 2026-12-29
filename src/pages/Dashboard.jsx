import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  FaWallet,
  FaChartLine,
  FaRupeeSign,
  FaBriefcase,
  FaHistory,
  FaSignOutAlt,
  FaUser,
  FaPlus,
  FaTimes,
  FaTrash,
  FaEdit,
  FaSearch,
  FaStar
} from 'react-icons/fa';

function Dashboard() {
  const navigate = useNavigate();

  // Render Backend URL
  const API = 'https://zerodha-springboot-backend.onrender.com';

  const [profile, setProfile] = useState({
    id: null,
    name: 'Loading...',
    email: '',
    mobile: ''
  });

  const [portfolio, setPortfolio] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [transactionFilter, setTransactionFilter] = useState('ALL');
  const [transactionSearch, setTransactionSearch] = useState('');

  const [showSellForm, setShowSellForm] = useState(false);
  const [sellingStock, setSellingStock] = useState(null);
  const [sellQuantity, setSellQuantity] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [selling, setSelling] = useState(false);

  const [watchlistLoading, setWatchlistLoading] = useState(false);

  const emptyStock = {
    stockName: '',
    symbol: '',
    quantity: '',
    averagePrice: ''
  };

  const [stock, setStock] = useState(emptyStock);

  const marketStocks = [
    { name: 'Reliance Industries', symbol: 'RELIANCE', price: 1300, previousPrice: 1285 },
    { name: 'Tata Consultancy Services', symbol: 'TCS', price: 3500, previousPrice: 3470 },
    { name: 'Infosys', symbol: 'INFY', price: 1600, previousPrice: 1615 },
    { name: 'HDFC Bank', symbol: 'HDFCBANK', price: 1700, previousPrice: 1680 },
    { name: 'Tata Motors', symbol: 'TATAMOTORS', price: 780, previousPrice: 765 }
  ];

  // Load Dashboard Data
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedUser = JSON.parse(
          localStorage.getItem('user') || 'null'
        );

        if (!storedUser || !storedUser.email) {
          navigate('/login');
          return;
        }

        const email = storedUser.email.trim();

        const profileResponse = await fetch(
          `${API}/api/users/profile/${encodeURIComponent(email)}`
        );

        if (!profileResponse.ok) {
          const errorText = await profileResponse.text();
          throw new Error(errorText || 'Profile loading failed');
        }

        const profileData = await profileResponse.json();

        setProfile(profileData);

        const portfolioResponse = await fetch(
          `${API}/api/portfolio/${profileData.id}`
        );

        if (!portfolioResponse.ok) {
          throw new Error('Portfolio loading failed');
        }

        setPortfolio(await portfolioResponse.json());

        const transactionResponse = await fetch(
          `${API}/api/transactions/${profileData.id}`
        );

        if (!transactionResponse.ok) {
          throw new Error('Transaction loading failed');
        }

        setTransactions(await transactionResponse.json());

        const watchlistResponse = await fetch(
          `${API}/api/watchlist/${profileData.id}`
        );

        if (!watchlistResponse.ok) {
          throw new Error('Watchlist loading failed');
        }

        setWatchlist(await watchlistResponse.json());

      } catch (err) {
        console.error('Dashboard Error:', err);
        setError(err.message || 'Unable to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  // Add Watchlist
  const handleAddWatchlist = async (item) => {
    if (watchlist.some(w =>
      w.symbol.toUpperCase() === item.symbol.toUpperCase()
    )) {
      setMessage('Stock already exists in Watchlist!');
      return;
    }

    setWatchlistLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch(`${API}/api/watchlist/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: profile.id,
          stockName: item.name,
          symbol: item.symbol
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(typeof data === 'string' ? data : 'Unable to add stock');
      }

      setWatchlist(previous => [...previous, data]);
      setMessage('Stock added to Watchlist!');

    } catch (err) {
      setError(err.message);
    } finally {
      setWatchlistLoading(false);
    }
  };

  // Remove Watchlist
  const handleRemoveWatchlist = async (id) => {
    try {
      const response = await fetch(
        `${API}/api/watchlist/delete/${id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error('Unable to remove stock');
      }

      setWatchlist(previous =>
        previous.filter(item => item.id !== id)
      );

      setMessage('Stock removed successfully!');

    } catch (err) {
      setError(err.message);
    }
  };

  // Demo Current Price
  const getDemoCurrentPrice = (item) => {
    const prices = {
      RELIANCE: 1300,
      TCS: 3500,
      INFY: 1600,
      HDFCBANK: 1700,
      TATAMOTORS: 780
    };

    const symbol = String(item.symbol || '').toUpperCase();

    return prices[symbol] || Number(item.averagePrice || 0) * 1.05;
  };

  const formatCurrency = (amount) => {
    return Number(amount || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  // Add Transaction
  const addTransaction = async (savedStock) => {
    const response = await fetch(`${API}/api/transactions/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: profile.id,
        stockName: savedStock.stockName,
        symbol: savedStock.symbol,
        transactionType: 'BUY',
        quantity: Number(savedStock.quantity),
        price: Number(savedStock.averagePrice)
      })
    });

    if (!response.ok) {
      throw new Error('Transaction save failed');
    }

    const data = await response.json();
    setTransactions(previous => [data, ...previous]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStock(previous => ({
      ...previous,
      [name]: value
    }));
  };

  const handleEditStock = (item) => {
    setStock({
      stockName: item.stockName,
      symbol: item.symbol,
      quantity: String(item.quantity),
      averagePrice: String(item.averagePrice)
    });

    setEditingId(item.id);
    setShowForm(true);
    setMessage('');
    setError('');
  };

  const handleCancelForm = () => {
    setStock(emptyStock);
    setEditingId(null);
    setShowForm(false);
    setMessage('');
    setError('');
  };

  // Save Stock
  const handleSaveStock = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage('');
    setError('');

    try {
      const isEditing = editingId !== null;

      const url = isEditing
        ? `${API}/api/portfolio/update/${editingId}`
        : `${API}/api/portfolio/add`;

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(!isEditing && { userId: profile.id }),
          stockName: stock.stockName.trim(),
          symbol: stock.symbol.trim().toUpperCase(),
          quantity: Number(stock.quantity),
          averagePrice: Number(stock.averagePrice)
        })
      });

      if (!response.ok) {
        throw new Error('Stock save failed');
      }

      const savedStock = await response.json();

      if (isEditing) {
        setPortfolio(previous =>
          previous.map(item =>
            item.id === editingId ? savedStock : item
          )
        );

        setMessage('Stock updated successfully!');

      } else {
        setPortfolio(previous => [...previous, savedStock]);

        try {
          await addTransaction(savedStock);
          setMessage('Stock added and transaction saved!');
        } catch (err) {
          setMessage('Stock added, but transaction could not be saved.');
        }
      }

      setStock(emptyStock);
      setEditingId(null);
      setShowForm(false);

    } catch (err) {
      setError(err.message || 'Unable to save stock');
    } finally {
      setSaving(false);
    }
  };

  // Delete Stock
  const handleDeleteStock = async (id) => {
    if (!window.confirm('Are you sure you want to delete this stock?')) {
      return;
    }

    setDeletingId(id);

    try {
      const response = await fetch(
        `${API}/api/portfolio/delete/${id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setPortfolio(previous =>
        previous.filter(item => item.id !== id)
      );

      setMessage('Stock deleted successfully!');

      if (editingId === id) {
        handleCancelForm();
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Open Sell Form
  const handleOpenSellForm = (item) => {
    setSellingStock(item);
    setSellQuantity('');
    setSellPrice(String(getDemoCurrentPrice(item)));
    setShowSellForm(true);
    setMessage('');
    setError('');
  };

  const handleCloseSellForm = () => {
    setShowSellForm(false);
    setSellingStock(null);
    setSellQuantity('');
    setSellPrice('');
  };

  // Sell Stock
  const handleSellStock = async (e) => {
    e.preventDefault();

    if (!sellingStock) return;

    const quantity = Number(sellQuantity);
    const price = Number(sellPrice);

    if (
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      quantity > sellingStock.quantity
    ) {
      setError('Please enter a valid quantity.');
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError('Please enter a valid selling price.');
      return;
    }

    setSelling(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch(`${API}/api/transactions/sell`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: profile.id,
          portfolioId: sellingStock.id,
          quantity,
          price
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(typeof data === 'string' ? data : 'Unable to sell stock');
      }

      if (quantity === sellingStock.quantity) {
        setPortfolio(previous =>
          previous.filter(item => item.id !== sellingStock.id)
        );
      } else {
        setPortfolio(previous =>
          previous.map(item =>
            item.id === sellingStock.id
              ? { ...item, quantity: item.quantity - quantity }
              : item
          )
        );
      }

      setTransactions(previous => [data, ...previous]);

      setMessage(`${quantity} shares of ${sellingStock.stockName} sold successfully!`);

      handleCloseSellForm();

    } catch (err) {
      setError(err.message);
    } finally {
      setSelling(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const totalInvestment = portfolio.reduce(
    (total, item) =>
      total + Number(item.quantity) * Number(item.averagePrice),
    0
  );

  const totalCurrentValue = portfolio.reduce(
    (total, item) =>
      total + Number(item.quantity) * getDemoCurrentPrice(item),
    0
  );

  const totalProfitLoss = totalCurrentValue - totalInvestment;

  const filteredPortfolio = portfolio.filter(item =>
    String(item.stockName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(item.symbol || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTransactions = transactions.filter(item => {
    const matchesType =
      transactionFilter === 'ALL' ||
      item.transactionType === transactionFilter;

    const search = transactionSearch.toLowerCase();

    const matchesSearch =
      String(item.stockName || '').toLowerCase().includes(search) ||
      String(item.symbol || '').toLowerCase().includes(search);

    return matchesType && matchesSearch;
  });

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="dashboard-page">
      <div className="container">

        <div className="dashboard-heading">
          <div>
            <span>INVESTMENT OVERVIEW</span>
            <h1>My Dashboard</h1>
            <p>Welcome back, {loading ? 'Loading...' : profile.name}!</p>
          </div>

          <div className="dashboard-actions">
            <div className="dashboard-date">{today}</div>

            <button
              className="dashboard-logout-btn"
              onClick={handleLogout}
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        {/* Profile */}
        <div className="dashboard-section">
          <div className="dashboard-section-heading">
            <h3><FaUser /> My Profile</h3>
            <span>Account Information</span>
          </div>

          <div className="p-3">
            {loading ? (
              <p>Loading profile...</p>
            ) : profile.id ? (
              <>
                <h5>{profile.name}</h5>
                <p>Email: {profile.email}</p>
                <p>Mobile: {profile.mobile}</p>
              </>
            ) : (
              <p className="text-danger">
                {error || 'Profile not found.'}
              </p>
            )}
          </div>
        </div>

        {/* Messages */}
        {message && <p className="text-success p-3">{message}</p>}
        {error && <p className="text-danger p-3">{error}</p>}

        {/* Summary Cards */}
        <div className="row g-4 mb-4">
          <div className="col-md-6 col-lg-3">
            <div className="dashboard-card">
              <div className="dashboard-card-icon"><FaWallet /></div>
              <p>Total Investment</p>
              <h3>₹{formatCurrency(totalInvestment)}</h3>
              <span>Amount invested</span>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="dashboard-card">
              <div className="dashboard-card-icon"><FaChartLine /></div>
              <p>Current Value</p>
              <h3>₹{formatCurrency(totalCurrentValue)}</h3>
              <span>Demo market value</span>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="dashboard-card">
              <div className="dashboard-card-icon"><FaRupeeSign /></div>
              <p>Total Profit / Loss</p>
              <h3 className={totalProfitLoss >= 0 ? 'text-success' : 'text-danger'}>
                {totalProfitLoss >= 0 ? '+' : '-'}₹{formatCurrency(Math.abs(totalProfitLoss))}
              </h3>
              <span>Demo Profit / Loss</span>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="dashboard-card">
              <div className="dashboard-card-icon"><FaBriefcase /></div>
              <p>Active Holdings</p>
              <h3>{portfolio.length}</h3>
              <span>Stocks in portfolio</span>
            </div>
          </div>
        </div>

        {/* Portfolio */}
        <div className="dashboard-section">
          <div className="dashboard-section-heading">
            <h3><FaBriefcase /> My Portfolio</h3>

            <button
              className="btn btn-primary"
              onClick={() => {
                if (showForm) {
                  handleCancelForm();
                } else {
                  setStock(emptyStock);
                  setEditingId(null);
                  setShowForm(true);
                  setMessage('');
                  setError('');
                }
              }}
            >
              {showForm ? <FaTimes /> : <FaPlus />}
              {' '}
              {showForm ? 'Close Form' : 'Add Stock'}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSaveStock} className="p-4">
              <h5 className="mb-3">
                {editingId !== null ? 'Edit Stock' : 'Add New Stock'}
              </h5>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Stock Name</label>
                  <input
                    type="text"
                    name="stockName"
                    className="form-control"
                    value={stock.stockName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Stock Symbol</label>
                  <input
                    type="text"
                    name="symbol"
                    className="form-control"
                    value={stock.symbol}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    className="form-control"
                    min="1"
                    step="1"
                    value={stock.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Average Price</label>
                  <input
                    type="number"
                    name="averagePrice"
                    className="form-control"
                    min="0.01"
                    step="0.01"
                    value={stock.averagePrice}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success mt-4"
                disabled={saving}
              >
                {saving ? 'Saving...' : editingId !== null ? 'Update Stock' : 'Save Stock'}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="btn btn-secondary mt-4 ms-2"
                  onClick={handleCancelForm}
                >
                  Cancel
                </button>
              )}
            </form>
          )}

          <div className="p-3">
            <label className="form-label">
              <FaSearch /> Search Your Stocks
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Search company or symbol..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="table-responsive">
            <table className="table dashboard-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Symbol</th>
                  <th>Quantity</th>
                  <th>Average Price</th>
                  <th>Current Price</th>
                  <th>Total Investment</th>
                  <th>Current Value</th>
                  <th>Profit / Loss</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPortfolio.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center">
                      {portfolio.length === 0 ? 'No stocks added yet.' : 'No matching stocks found.'}
                    </td>
                  </tr>
                ) : (
                  filteredPortfolio.map(item => {
                    const currentPrice = getDemoCurrentPrice(item);
                    const investment = Number(item.quantity) * Number(item.averagePrice);
                    const currentValue = Number(item.quantity) * currentPrice;
                    const profitLoss = currentValue - investment;

                    return (
                      <tr key={item.id}>
                        <td>{item.stockName}</td>
                        <td>{item.symbol}</td>
                        <td>{item.quantity}</td>
                        <td>₹{formatCurrency(item.averagePrice)}</td>
                        <td>₹{formatCurrency(currentPrice)}</td>
                        <td>₹{formatCurrency(investment)}</td>
                        <td>₹{formatCurrency(currentValue)}</td>

                        <td className={profitLoss >= 0 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                          {profitLoss >= 0 ? '+' : '-'}₹{formatCurrency(Math.abs(profitLoss))}
                        </td>

                        <td>
                          <div className="d-flex gap-2 flex-wrap">
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleOpenSellForm(item)}
                              disabled={selling || saving}
                            >
                              SELL
                            </button>

                            <button
                              className="btn btn-warning btn-sm"
                              onClick={() => handleEditStock(item)}
                            >
                              <FaEdit /> Edit
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteStock(item.id)}
                              disabled={deletingId === item.id}
                            >
                              <FaTrash /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sell Popup */}
        {showSellForm && sellingStock && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              background: 'rgba(0,0,0,0.65)',
              zIndex: 9999,
              padding: '15px'
            }}
          >
            <div className="bg-white rounded-4 shadow p-4" style={{ width: '100%', maxWidth: '450px' }}>
              <div className="d-flex justify-content-between mb-3">
                <h4 className="text-danger">Sell Stock</h4>

                <button className="btn btn-light" onClick={handleCloseSellForm}>
                  <FaTimes />
                </button>
              </div>

              <p><strong>Company:</strong> {sellingStock.stockName}</p>
              <p><strong>Symbol:</strong> {sellingStock.symbol}</p>
              <p><strong>Available Quantity:</strong> {sellingStock.quantity}</p>

              <form onSubmit={handleSellStock}>
                <div className="mb-3">
                  <label className="form-label">Quantity to Sell</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    max={sellingStock.quantity}
                    value={sellQuantity}
                    onChange={e => setSellQuantity(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Selling Price (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0.01"
                    step="0.01"
                    value={sellPrice}
                    onChange={e => setSellPrice(e.target.value)}
                    required
                  />
                </div>

                {Number(sellQuantity) > 0 && Number(sellPrice) > 0 && (
                  <div className="alert alert-info">
                    Total Sell Amount: ₹{formatCurrency(Number(sellQuantity) * Number(sellPrice))}
                  </div>
                )}

                {error && <p className="text-danger">{error}</p>}

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-danger flex-grow-1" disabled={selling}>
                    {selling ? 'Selling...' : 'Confirm SELL'}
                  </button>

                  <button type="button" className="btn btn-secondary" onClick={handleCloseSellForm}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Market Overview */}
        <div className="dashboard-section">
          <div className="dashboard-section-heading">
            <h3><FaChartLine /> Market Overview</h3>
            <span>Demo Market Data</span>
          </div>

          <div className="p-3">
            <p className="text-muted">
              Explore sample stock prices and market movements.
            </p>

            <div className="market-overview-grid">
              {marketStocks.map(item => {
                const change = item.price - item.previousPrice;
                const percentage = (change / item.previousPrice) * 100;
                const isPositive = change >= 0;

                const alreadyAdded = watchlist.some(
                  w => w.symbol.toUpperCase() === item.symbol.toUpperCase()
                );

                return (
                  <div className="market-stock-card" key={item.symbol}>
                    <div className="market-stock-symbol">{item.symbol}</div>
                    <div className="market-stock-name">{item.name}</div>
                    <div className="market-stock-price">₹{formatCurrency(item.price)}</div>

                    <div className={`market-stock-change ${isPositive ? 'market-positive' : 'market-negative'}`}>
                      {isPositive ? '▲' : '▼'} ₹{formatCurrency(Math.abs(change))}
                      {' ('}{isPositive ? '+' : ''}{percentage.toFixed(2)}%{')'}
                    </div>

                    <div className="mt-2 text-muted">
                      Previous: ₹{formatCurrency(item.previousPrice)}
                    </div>

                    <span className="market-demo-label">DEMO PRICE</span>

                    <button
                      className={alreadyAdded ? 'btn btn-secondary btn-sm w-100 mt-3' : 'btn btn-outline-warning btn-sm w-100 mt-3'}
                      onClick={() => handleAddWatchlist(item)}
                      disabled={alreadyAdded || watchlistLoading || loading || !profile.id}
                    >
                      <FaStar /> {alreadyAdded ? 'Added to Watchlist' : 'Add to Watchlist'}
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="text-warning mt-4 mb-0">
              Note: These are sample prices for learning purposes, not real-time stock market prices.
            </p>
          </div>
        </div>

        {/* Watchlist */}
        <div className="dashboard-section">
          <div className="dashboard-section-heading">
            <h3><FaStar /> My Watchlist</h3>
            <span>{watchlist.length} Saved Stocks</span>
          </div>

          <div className="table-responsive">
            <table className="table dashboard-table">
              <thead>
                <tr>
                  <th>Stock Name</th>
                  <th>Symbol</th>
                  <th>Demo Price</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {watchlist.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">
                      Your Watchlist is empty. Add stocks from Market Overview.
                    </td>
                  </tr>
                ) : (
                  watchlist.map(item => {
                    const marketItem = marketStocks.find(
                      stockItem => stockItem.symbol === item.symbol
                    );

                    return (
                      <tr key={item.id}>
                        <td>{item.stockName}</td>
                        <td>{item.symbol}</td>
                        <td>
                          {marketItem ? '₹' + formatCurrency(marketItem.price) : 'Demo price unavailable'}
                        </td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleRemoveWatchlist(item.id)}
                          >
                            <FaTrash /> Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transaction History */}
        <div className="dashboard-section">
          <div className="dashboard-section-heading">
            <h3><FaHistory /> Transaction History</h3>
            <span>{filteredTransactions.length} Transactions</span>
          </div>

          <div className="p-3">
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Filter Transaction</label>

                <select
                  className="form-select"
                  value={transactionFilter}
                  onChange={e => setTransactionFilter(e.target.value)}
                >
                  <option value="ALL">All Transactions</option>
                  <option value="BUY">BUY Only</option>
                  <option value="SELL">SELL Only</option>
                </select>
              </div>

              <div className="col-md-8">
                <label className="form-label">Search Transaction</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search stock name or symbol..."
                  value={transactionSearch}
                  onChange={e => setTransactionSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table dashboard-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Stock Name</th>
                  <th>Symbol</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total Amount</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center">
                      No matching transactions found.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map(item => (
                    <tr key={item.id}>
                      <td>#{item.id}</td>
                      <td>
                        {item.transactionDate
                          ? new Date(item.transactionDate).toLocaleString('en-IN')
                          : '-'}
                      </td>
                      <td>{item.stockName}</td>
                      <td>{item.symbol}</td>
                      <td>
                        <span className={item.transactionType === 'BUY' ? 'badge bg-success' : 'badge bg-danger'}>
                          {item.transactionType}
                        </span>
                      </td>
                      <td>{item.quantity}</td>
                      <td>₹{formatCurrency(item.price)}</td>
                      <td>₹{formatCurrency(Number(item.quantity) * Number(item.price))}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="dashboard-note">
          Note: Portfolio, Watchlist and transaction information is fetched from MySQL.
          Market prices shown here are demo values.
        </p>

      </div>
    </div>
  );
}

export default Dashboard;