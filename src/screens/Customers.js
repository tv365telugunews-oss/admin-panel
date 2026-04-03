import { useMemo, useState } from 'react';
import { useAdminData } from '../context/AdminDataContext';

export default function Customers() {
  const { customers, stats } = useAdminData();
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    return customers.filter((customer) => {
      const q = query.toLowerCase();
      return (
        customer.name.toLowerCase().includes(q) ||
        customer.phone.includes(query) ||
        customer.location.toLowerCase().includes(q)
      );
    });
  }, [customers, query]);

  return (
    <section className="panel page-panel">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Customers</p>
          <h2>Customer management</h2>
          <p className="hero-text">{stats.activeCustomers} active customers across current store network.</p>
        </div>
      </div>

      <div className="toolbar-row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="text-input"
          placeholder="Search customer, phone, location"
        />
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Total orders</th>
              <th>Total spent</th>
              <th>SHG</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.phone}</td>
                <td>{customer.location}</td>
                <td>{customer.totalOrders}</td>
                <td>Rs {customer.totalSpent}</td>
                <td>{customer.isSHGMember ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
