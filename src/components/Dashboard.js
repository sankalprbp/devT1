import React, { useState, useEffect } from 'react';
import { Phone, Activity, BarChart3, CreditCard, Webhook, Plus, Settings, Play, Pause, Trash2, Edit, PhoneCall, Clock, DollarSign, Users } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('agents');
  const [callLogs, setCallLogs] = useState([
    { id: 1, caller: '+1-555-0123', duration: '02:34', status: 'completed', agent: 'Reception Bot', timestamp: '2025-05-30 14:23' },
    { id: 2, caller: '+1-555-0456', duration: '01:12', status: 'missed', agent: 'Support Bot', timestamp: '2025-05-30 13:45' },
    { id: 3, caller: '+1-555-0789', duration: '04:21', status: 'completed', agent: 'Sales Bot', timestamp: '2025-05-30 12:10' },
  ]);

  const [agents, setAgents] = useState([
    { id: 1, name: 'Reception Bot', status: 'active', calls: 23, voice: 'Alloy', prompt: 'You are a helpful receptionist...' },
    { id: 2, name: 'Support Bot', status: 'paused', calls: 15, voice: 'Echo', prompt: 'You provide technical support...' },
    { id: 3, name: 'Sales Bot', status: 'active', calls: 8, voice: 'Nova', prompt: 'You help with sales inquiries...' },
  ]);

  const tabs = [
    { id: 'agents', label: 'Voice Agents', icon: Phone },
    { id: 'logs', label: 'Call Logs', icon: Activity },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'webhooks', label: 'Webhooks', icon: Webhook },
  ];

  const VoiceAgentsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Voice Agents</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
          <Plus size={20} />
          Create Agent
        </button>
      </div>
      
      <div className="grid gap-4">
        {agents.map(agent => (
          <div key={agent.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    agent.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {agent.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{agent.calls} calls handled</p>
                <p className="text-sm text-gray-500 mb-3">Voice: {agent.voice}</p>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border">
                  {agent.prompt}
                </p>
              </div>
              <div className="flex gap-2 ml-4">
                <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                  <Edit size={18} />
                </button>
                <button className={`p-2 rounded transition-colors ${
                  agent.status === 'active' 
                    ? 'text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50' 
                    : 'text-green-600 hover:text-green-700 hover:bg-green-50'
                }`}>
                  {agent.status === 'active' ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CallLogsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Call Logs</h2>
        <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors">
          Export CSV
        </button>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Caller</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agent</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {callLogs.map(log => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.caller}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{log.agent}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{log.duration}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    log.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {log.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{log.timestamp}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:text-blue-900 cursor-pointer">
                  View Details
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const AnalyticsTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <PhoneCall className="text-blue-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Calls</p>
              <p className="text-2xl font-bold text-gray-900">1,247</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Clock className="text-green-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Duration</p>
              <p className="text-2xl font-bold text-gray-900">3:42</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="text-purple-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">94.2%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <DollarSign className="text-yellow-600" size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">$432</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Call Volume (Last 7 Days)</h3>
        <div className="h-64 flex items-end justify-between space-x-2">
          {[45, 52, 38, 61, 47, 55, 43].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="bg-blue-500 w-full rounded-t"
                style={{ height: `${height}%` }}
              ></div>
              <span className="text-xs text-gray-600 mt-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const BillingTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Billing</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Usage</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Voice minutes</span>
              <span className="font-medium">1,247 / 2,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '62%' }}></div>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>$124.70 used</span>
              <span>$75.30 remaining</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Invoice</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount</span>
              <span className="font-medium text-lg">$124.70</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Due Date</span>
              <span className="font-medium">June 1, 2025</span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
              Pay Now
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoice History</h3>
        <div className="space-y-3">
          {[
            { date: 'May 1, 2025', amount: '$98.50', status: 'Paid' },
            { date: 'Apr 1, 2025', amount: '$112.30', status: 'Paid' },
            { date: 'Mar 1, 2025', amount: '$89.70', status: 'Paid' },
          ].map((invoice, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <span className="text-gray-600">{invoice.date}</span>
              <span className="font-medium">{invoice.amount}</span>
              <span className="text-green-600 text-sm font-medium">{invoice.status}</span>
              <button className="text-blue-600 hover:text-blue-800 text-sm">Download</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const WebhooksTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Webhooks</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
          <Plus size={20} />
          Add Webhook
        </button>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Webhooks</h3>
        <div className="space-y-4">
          {[
            { url: 'https://api.yourapp.com/call-started', events: ['call.started', 'call.ended'], status: 'active' },
            { url: 'https://crm.yourcompany.com/webhook', events: ['call.completed'], status: 'active' },
            { url: 'https://analytics.yourapp.com/events', events: ['call.failed'], status: 'inactive' },
          ].map((webhook, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 mb-2">{webhook.url}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {webhook.events.map((event, eventIndex) => (
                      <span key={eventIndex} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {event}
                      </span>
                    ))}
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    webhook.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {webhook.status}
                  </span>
                </div>
                <div className="flex gap-2 ml-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm px-3 py-1 border border-blue-600 rounded hover:bg-blue-50 transition-colors">
                    Test
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 p-1">
                    <Edit size={16} />
                  </button>
                  <button className="text-red-600 hover:text-red-800 p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Webhook Events</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Call Events</h4>
            <ul className="space-y-1 text-gray-600">
              <li>• call.started</li>
              <li>• call.ended</li>
              <li>• call.completed</li>
              <li>• call.failed</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Agent Events</h4>
            <ul className="space-y-1 text-gray-600">
              <li>• agent.response</li>
              <li>• agent.error</li>
              <li>• recording.available</li>
              <li>• transcript.ready</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'agents': return <VoiceAgentsTab />;
      case 'logs': return <CallLogsTab />;
      case 'analytics': return <AnalyticsTab />;
      case 'billing': return <BillingTab />;
      case 'webhooks': return <WebhooksTab />;
      default: return <VoiceAgentsTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Phone className="text-blue-600" size={28} />
                <h1 className="text-xl font-bold text-gray-900">Voice Agent Pro</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings size={20} />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                U
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-8">
          {/* Sidebar */}
          <nav className="w-64 space-y-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Main Content */}
          <main className="flex-1">
            {renderActiveTab()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;