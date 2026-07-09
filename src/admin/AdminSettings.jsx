import { useState } from 'react';
import { Settings, Save, Globe, Mail, Shield, Smartphone } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [form, setForm] = useState({
    siteName: 'Calcuto Pro',
    siteUrl: 'https://calcuto.pro',
    contactEmail: 'hello@calcuto.pro',
    seoTitle: 'Calcuto Pro - Premium Digital Tools',
    seoDesc: 'The ultimate toolkit for your financial and business needs.',
    paypalClientId: 'Ab0TSRsj8uaIHI9iHrmxF-0jutXaFHxIPUEweSlMN3dwpgIYXsQIjjxj3_PSMfHtFx2YN85EMNUZ_9M4',
    razorpayKeyId: 'rzp_live_T7wYG3oAFVgCV7',
  });

  const handleChange = (name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Simulate save
    alert('Settings saved successfully!');
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'payment', label: 'Payment Gateways', icon: Shield },
    { id: 'seo', label: 'SEO & Meta', icon: Smartphone },
    { id: 'email', label: 'Email Notifications', icon: Mail },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-[var(--text-primary)] mb-1">
            Site Settings
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] font-medium">
            Manage your global site configuration.
          </p>
        </div>
        <Button icon={Save} onClick={handleSave} className="shadow-lg shadow-primary-500/20">
          Save Changes
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 flex flex-col gap-2 shrink-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-500'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <tab.icon size={18} className={activeTab === tab.id ? '' : 'opacity-60'} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="flex-1 w-full">
          <form onSubmit={handleSave} className="flex flex-col gap-6">
            
            {activeTab === 'general' && (
              <Card hover={false} padding="p-6 md:p-8" className="border border-[var(--border-color)]">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-6">General Settings</h2>
                <div className="flex flex-col gap-5 max-w-xl">
                  <Input
                    name="siteName"
                    label="Site Name"
                    value={form.siteName}
                    onChange={handleChange}
                  />
                  <Input
                    name="siteUrl"
                    label="Site URL"
                    type="url"
                    value={form.siteUrl}
                    onChange={handleChange}
                  />
                  <Input
                    name="contactEmail"
                    label="Contact Email Address"
                    type="email"
                    value={form.contactEmail}
                    onChange={handleChange}
                  />
                </div>
              </Card>
            )}

            {activeTab === 'payment' && (
              <Card hover={false} padding="p-6 md:p-8" className="border border-[var(--border-color)]">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-6">Payment Gateways</h2>
                <div className="flex flex-col gap-6 max-w-2xl">
                  <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">P</div>
                      <h3 className="font-bold text-[var(--text-primary)]">PayPal Settings</h3>
                    </div>
                    <Input
                      name="paypalClientId"
                      label="PayPal Client ID"
                      value={form.paypalClientId}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">R</div>
                      <h3 className="font-bold text-[var(--text-primary)]">Razorpay Settings</h3>
                    </div>
                    <Input
                      name="razorpayKeyId"
                      label="Razorpay Key ID"
                      value={form.razorpayKeyId}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'seo' && (
              <Card hover={false} padding="p-6 md:p-8" className="border border-[var(--border-color)]">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-6">SEO Configuration</h2>
                <div className="flex flex-col gap-5 max-w-xl">
                  <Input
                    name="seoTitle"
                    label="Global Meta Title"
                    value={form.seoTitle}
                    onChange={handleChange}
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[14px] font-semibold text-[var(--text-secondary)]">
                      Global Meta Description
                    </label>
                    <textarea
                      value={form.seoDesc}
                      onChange={e => handleChange('seoDesc', e.target.value)}
                      rows={4}
                      className="w-full bg-[var(--bg-input)] border-2 border-[var(--border-color)] rounded-xl px-4 py-3 text-[15px] text-[var(--text-primary)] font-sans focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-y"
                    />
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'email' && (
              <Card hover={false} padding="p-6 md:p-8" className="border border-[var(--border-color)]">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-6">Email Settings</h2>
                <div className="p-6 text-center text-[var(--text-secondary)] border-2 border-dashed border-[var(--border-color)] rounded-xl">
                  <Mail className="mx-auto mb-3 opacity-50" size={32} />
                  <p>Email notifications are currently powered by Firebase Auth.<br/>Additional SMTP settings will be available here.</p>
                </div>
              </Card>
            )}

          </form>
        </div>
      </div>
    </div>
  );
}
