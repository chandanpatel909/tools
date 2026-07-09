import { useState } from 'react';
import { Search, ShoppingBag, Eye, Download, CreditCard, CheckCircle2, Clock } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

// Mock orders data
const initialOrders = [
  {
    id: 'ORD-2024-001',
    customer: { name: 'Alice Smith', email: 'alice@example.com' },
    product: { name: 'SaaS Dashboard Pro', type: 'Template' },
    amount: 149.00,
    status: 'completed',
    date: '2024-03-15T10:30:00Z',
    gateway: 'Stripe',
  },
  {
    id: 'ORD-2024-002',
    customer: { name: 'Bob Johnson', email: 'bob@example.com' },
    product: { name: 'Startup Financial Model', type: 'Spreadsheet' },
    amount: 49.00,
    status: 'completed',
    date: '2024-03-14T15:45:00Z',
    gateway: 'PayPal',
  },
  {
    id: 'ORD-2024-003',
    customer: { name: 'Charlie Davis', email: 'charlie@example.com' },
    product: { name: 'Ultimate Marketing Kit', type: 'Bundle' },
    amount: 89.00,
    status: 'pending',
    date: '2024-03-14T09:15:00Z',
    gateway: 'Razorpay',
  },
  {
    id: 'ORD-2024-004',
    customer: { name: 'Diana Prince', email: 'diana@example.com' },
    product: { name: 'Freelancer Invoice Template', type: 'Template' },
    amount: 19.00,
    status: 'completed',
    date: '2024-03-12T11:20:00Z',
    gateway: 'Stripe',
  },
  {
    id: 'ORD-2024-005',
    customer: { name: 'Evan Wright', email: 'evan@example.com' },
    product: { name: 'E-commerce UI Kit', type: 'Design' },
    amount: 79.00,
    status: 'refunded',
    date: '2024-03-10T14:10:00Z',
    gateway: 'PayPal',
  }
];

export default function AdminOrders() {
  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState('');

  const filtered = orders.filter(o => 
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
    o.customer.email.toLowerCase().includes(search.toLowerCase()) ||
    o.product.name.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed': return <Badge color="#10b981"><CheckCircle2 size={12} className="mr-1 inline" /> Completed</Badge>;
      case 'pending': return <Badge color="#f59e0b"><Clock size={12} className="mr-1 inline" /> Pending</Badge>;
      case 'refunded': return <Badge color="#ef4444">Refunded</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const totalRevenue = orders.filter(o => o.status === 'completed').reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-[var(--text-primary)] mb-1">
            Orders & Sales
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] font-medium">
            Manage your customer orders and revenue.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" icon={Download}>Export CSV</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card hover={false} padding="p-5" className="border border-[var(--border-color)]">
          <p className="text-[13px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-1">Total Orders</p>
          <p className="text-3xl font-black font-heading text-[var(--text-primary)]">{orders.length}</p>
        </Card>
        <Card hover={false} padding="p-5" className="border border-[var(--border-color)]">
          <p className="text-[13px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-1">Completed Sales</p>
          <p className="text-3xl font-black font-heading text-[var(--text-primary)]">{orders.filter(o => o.status === 'completed').length}</p>
        </Card>
        <Card hover={false} padding="p-5" className="border border-[var(--border-color)]">
          <p className="text-[13px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-1">Total Revenue</p>
          <p className="text-3xl font-black font-heading text-emerald-600 dark:text-emerald-500">${totalRevenue.toFixed(2)}</p>
        </Card>
      </div>

      <div className="flex items-center gap-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 mb-6 max-w-md focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all shadow-sm">
        <Search size={18} className="text-[var(--text-tertiary)] shrink-0" />
        <input
          type="text"
          placeholder="Search by order ID, customer, or product..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
      </div>

      <Card hover={false} className="border border-[var(--border-color)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                <th className="p-4 text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Order ID & Date</th>
                <th className="p-4 text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Customer</th>
                <th className="p-4 text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Product</th>
                <th className="p-4 text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Amount</th>
                <th className="p-4 text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Status</th>
                <th className="p-4 text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-[var(--text-tertiary)]">
                    <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
                    <p className="font-medium">No orders found.</p>
                  </td>
                </tr>
              ) : (
                filtered.map(order => (
                  <tr key={order.id} className="hover:bg-[var(--bg-secondary)] transition-colors">
                    <td className="p-4">
                      <p className="text-[14px] font-bold text-[var(--text-primary)]">{order.id}</p>
                      <p className="text-[12px] text-[var(--text-tertiary)] mt-0.5">{new Date(order.date).toLocaleDateString()}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-[14px] font-semibold text-[var(--text-primary)]">{order.customer.name}</p>
                      <p className="text-[13px] text-[var(--text-tertiary)]">{order.customer.email}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-[14px] font-medium text-[var(--text-primary)]">{order.product.name}</p>
                      <p className="text-[12px] text-[var(--text-tertiary)]">{order.product.type}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-[15px] font-bold text-[var(--text-primary)]">${order.amount.toFixed(2)}</p>
                      <p className="text-[12px] text-[var(--text-tertiary)] flex items-center gap-1 mt-0.5">
                        <CreditCard size={12} /> {order.gateway}
                      </p>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="p-4 text-right">
                      <Button variant="ghost" size="sm" icon={Eye}>View</Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
