import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Search,
  User,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  FileText,
  ChevronRight,
} from 'lucide-react';
import { KPICard } from '../KPICard';
import { frontlinerKPIs, customerData, complaintData } from '../../data/mockData';

export function FrontlinerDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(customerData[0]);

  const filteredCustomers = customerData.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.customerId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'badge-danger';
      case 'medium':
        return 'badge-warning';
      case 'low':
        return 'badge-info';
      default:
        return 'badge-success';
    }
  };

  const getKycColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'badge-success';
      case 'expired':
        return 'badge-danger';
      default:
        return 'badge-warning';
    }
  };

  // Mock tickets data
  const openTickets = [
    { id: 'TKT001', customer: 'Rajesh Kumar', issue: 'Unable to access net banking', priority: 'high', age: '2h' },
    { id: 'TKT002', customer: 'Priya Sharma', issue: 'Credit card statement query', priority: 'medium', age: '4h' },
    { id: 'TKT003', customer: 'Amit Patel', issue: 'Loan EMI clarification', priority: 'low', age: '1d' },
    { id: 'TKT004', customer: 'Sunita Reddy', issue: 'Account blocked - urgent', priority: 'high', age: '30m' },
  ];

  return (
    <div className="dashboard-content">
      {/* KPI Grid */}
      <div className="kpi-grid">
        {frontlinerKPIs.map((kpi, index) => (
          <KPICard key={index} data={kpi} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="charts-grid">
        {/* Customer Search & 360 View */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Customer 360 View</h3>
              <p className="chart-subtitle">Search and view customer details</p>
            </div>
          </div>

          {/* Search Bar */}
          <div style={{ position: 'relative', marginBottom: '20px' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
              }}
            />
            <input
              type="text"
              placeholder="Search by name or customer ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px 10px 40px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            />
          </div>

          {/* Customer List */}
          <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '20px' }}>
            {filteredCustomers.map((customer) => (
              <div
                key={customer.customerId}
                onClick={() => setSelectedCustomer(customer)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor:
                    selectedCustomer.customerId === customer.customerId
                      ? 'rgba(132, 88, 237, 0.08)'
                      : 'transparent',
                  border:
                    selectedCustomer.customerId === customer.customerId
                      ? '1px solid #8458ED'
                      : '1px solid transparent',
                  marginBottom: '8px',
                  transition: 'all 0.15s ease',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#f3f4f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <User size={20} color="#6b7280" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{customer.name}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>{customer.customerId}</div>
                </div>
                <span className={`badge ${getRiskColor(customer.riskFlag)}`}>
                  {customer.riskFlag === 'none' ? 'Low Risk' : `${customer.riskFlag} Risk`}
                </span>
                <ChevronRight size={16} color="#9ca3af" />
              </div>
            ))}
          </div>

          {/* Selected Customer Details */}
          {selectedCustomer && (
            <div
              style={{
                padding: '20px',
                backgroundColor: '#f9fafb',
                borderRadius: '12px',
                border: '1px solid #e5e7eb',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>
                    {selectedCustomer.name}
                  </h4>
                  <span style={{ fontSize: '13px', color: '#6b7280' }}>
                    {selectedCustomer.customerId}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span className={`badge ${getRiskColor(selectedCustomer.riskFlag)}`}>
                    {selectedCustomer.riskFlag === 'none' ? 'Low' : selectedCustomer.riskFlag} Risk
                  </span>
                  <span className={`badge ${getKycColor(selectedCustomer.kycStatus)}`}>
                    KYC: {selectedCustomer.kycStatus}
                  </span>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '16px',
                  marginBottom: '16px',
                }}
              >
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                    Total Balance
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 700 }}>
                    ₹{(selectedCustomer.totalBalance / 100000).toFixed(2)} L
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                    NPS Score
                  </div>
                  <div
                    style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      color:
                        selectedCustomer.npsScore >= 8
                          ? '#10b981'
                          : selectedCustomer.npsScore >= 6
                          ? '#f59e0b'
                          : '#ef4444',
                    }}
                  >
                    {selectedCustomer.npsScore}/10
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                    Open Tickets
                  </div>
                  <div
                    style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      color: selectedCustomer.openTickets > 0 ? '#f59e0b' : '#10b981',
                    }}
                  >
                    {selectedCustomer.openTickets}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                  Products
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {selectedCustomer.products.map((product) => (
                    <span
                      key={product}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 10px',
                        backgroundColor: 'rgba(132, 88, 237, 0.1)',
                        color: '#8458ED',
                        borderRadius: '100px',
                        fontSize: '12px',
                        fontWeight: 500,
                      }}
                    >
                      <CreditCard size={12} />
                      {product}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="chart-action-btn active" style={{ flex: 1 }}>
                  <Phone size={14} /> Call Customer
                </button>
                <button className="chart-action-btn" style={{ flex: 1 }}>
                  <Mail size={14} /> Send Email
                </button>
                <button className="chart-action-btn" style={{ flex: 1 }}>
                  <FileText size={14} /> View History
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Open Tickets */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">My Open Tickets</h3>
              <p className="chart-subtitle">Assigned to you</p>
            </div>
            <span className="badge badge-warning">{openTickets.length} Open</span>
          </div>

          <div className="alerts-container">
            {openTickets.map((ticket) => (
              <div
                key={ticket.id}
                className={`alert-card ${ticket.priority}`}
              >
                <div className="alert-icon">
                  {ticket.priority === 'high' ? (
                    <AlertTriangle size={18} />
                  ) : (
                    <FileText size={18} />
                  )}
                </div>
                <div className="alert-content">
                  <div className="alert-header">
                    <span className="alert-title">{ticket.id}</span>
                    <span
                      className={`badge ${
                        ticket.priority === 'high'
                          ? 'badge-danger'
                          : ticket.priority === 'medium'
                          ? 'badge-warning'
                          : 'badge-info'
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                  <p className="alert-description">{ticket.issue}</p>
                  <div className="alert-meta">
                    <span>
                      <User size={12} /> {ticket.customer}
                    </span>
                    <span>
                      <Clock size={12} /> {ticket.age} old
                    </span>
                  </div>
                  <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                    <button
                      className="chart-action-btn active"
                      style={{ fontSize: '11px', padding: '4px 8px' }}
                    >
                      Start Working
                    </button>
                    <button
                      className="chart-action-btn"
                      style={{ fontSize: '11px', padding: '4px 8px' }}
                    >
                      <CheckCircle size={12} /> Resolve
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Complaint Stats */}
      <div className="charts-grid">
        <div className="chart-card full-width">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Today's Complaint Categories</h3>
              <p className="chart-subtitle">Volume by type</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={complaintData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="category"
                stroke="#6b7280"
                fontSize={11}
                tickFormatter={(value) => value.split(' ')[0]}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#8458ED" radius={[4, 4, 0, 0]} name="Total" />
              <Bar dataKey="resolved" fill="#10b981" radius={[4, 4, 0, 0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Quick Actions</h3>
            <p className="chart-subtitle">Common tasks</p>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
          }}
        >
          {[
            { icon: <User size={24} />, label: 'New Customer', color: '#8458ED' },
            { icon: <CreditCard size={24} />, label: 'Issue Card', color: '#3b82f6' },
            { icon: <FileText size={24} />, label: 'Create Ticket', color: '#f59e0b' },
            { icon: <Phone size={24} />, label: 'Schedule Call', color: '#10b981' },
          ].map((action, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                padding: '24px',
                backgroundColor: '#f9fafb',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: '1px solid #e5e7eb',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(132, 88, 237, 0.08)';
                e.currentTarget.style.borderColor = '#8458ED';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f9fafb';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: `${action.color}15`,
                  color: action.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {action.icon}
              </div>
              <span style={{ fontSize: '14px', fontWeight: 500, color: '#374151' }}>
                {action.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
