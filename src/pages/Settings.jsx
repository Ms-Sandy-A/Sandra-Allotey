import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { toast } from 'react-toastify';

const initialUsers = [
  {
    id: 1,
    name: "John Mensah",
    client_id: 1,
    email: "john.mensah@acme.com",
    phone: "+233501234567",
    password: "password123"
  },
  {
    id: 2,
    name: "Abigail Tetteh",
    client_id: 1,
    email: "abigail.tetteh@acme.com",
    phone: "+233548112233",
    password: "password123"
  },
  {
    id: 3,
    name: "Kwame Owusu",
    client_id: 2,
    email: "kwame.owusu@betalogs.com",
    phone: "+233559998877",
    password: "password123"
  },
  {
    id: 4,
    name: "Sarah Boateng",
    client_id: 2,
    email: "sarah.boateng@betalogs.com",
    phone: "+233501223344"
  }
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [users, setUsers] = useState(initialUsers);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [formData, setFormData] = useState({
    organizationName: 'Vanguard Assurance',
    foodDelivery: {
      fullySubsidised: false,
      partlySubsidised: true,
      fullyPaidByEmployees: false
    },
    subsidyType: 'Fixed Amount',
    subsidyCurrency: 'GHS',
    subsidyAmount: '4000',
    subsidyPercentage: '%',
    portionCoverage: {
      deductionFromPayroll: false,
      cash: true
    },
    cutOffTime: {
      start: '18:30',
      end: '18:30'
    }
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCheckboxChange = (category, field) => {
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: !prev[category][field]
      }
    }));
  };

  const handleSave = () => {
    console.log('Saving settings:', formData);
    toast.success('Changes saved successfully!');
  };

  const handleInviteUser = () => {
    if (newUser.name && newUser.email && newUser.phone) {
      const user = {
        id: users.length + 1,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        client_id: 1
      };
      setUsers([...users, user]);
      setNewUser({ name: '', email: '', phone: '' });
      setShowInviteForm(false);
    }
  };

  const handleCancelInvite = () => {
    setNewUser({ name: '', email: '', phone: '' });
    setShowInviteForm(false);
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const isFoodDeliverySelected = Object.values(formData.foodDelivery).some(v => v);
  const isPartlySubsidised = formData.foodDelivery.partlySubsidised;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1">
        <Navbar />
        <div className="bg-white rounded-lg shadow-sm h-full">
          
          {/* Header */}
          <div className="border-b border-gray-200 px-8 pt-6">
            <h1 className="text-2xl font-normal text-gray-900 mb-4">Settings</h1>

            {/* Tabs */}
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('profile')}
                className={`pb-3 px-1 border-b-2 font-normal text-sm transition-colors ${
                  activeTab === 'profile'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Profile
              </button>

              <button
                onClick={() => setActiveTab('team')}
                className={`pb-3 px-1 border-b-2 font-normal text-sm transition-colors ${
                  activeTab === 'team'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Team
              </button>
            </div>
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="p-8 space-y-6">
              
              {/* Organization Name */}
              <div className="flex items-center gap-8">
                <label className="w-56 text-sm text-gray-700 text-right">
                  Organization's name:
                </label>
                <input
                  type="text"
                  value={formData.organizationName}
                  onChange={(e) => handleInputChange('organizationName', e.target.value)}
                  className="flex-1 max-w-md px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>

              {/* Food Delivery */}
              <div className="flex items-start gap-8">
                <label className="w-56 text-sm text-gray-700 text-right pt-2">
                  Food delivered to employees are:
                </label>
                <div className="flex-1 space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.foodDelivery.fullySubsidised}
                      onChange={() => handleCheckboxChange('foodDelivery', 'fullySubsidised')}
                    />
                    <span className="text-sm text-gray-700">Fully subsidised</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.foodDelivery.partlySubsidised}
                      onChange={() => handleCheckboxChange('foodDelivery', 'partlySubsidised')}
                    />
                    <span className="text-sm text-gray-700">Partly subsidised</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.foodDelivery.fullyPaidByEmployees}
                      onChange={() => handleCheckboxChange('foodDelivery', 'fullyPaidByEmployees')}
                    />
                    <span className="text-sm text-gray-700">Fully paid by employees</span>
                  </label>
                </div>
              </div>

              {/* Conditional Fields */}
              {isPartlySubsidised && (
                <>
                  {/* Subsidy Type */}
                  <div className="flex items-center gap-8">
                    <label className="w-56 text-sm text-gray-700 text-right">
                      Is the subsidy a percentage or a fixed amount?
                    </label>
                    <select
                      value={formData.subsidyType}
                      onChange={(e) => handleInputChange('subsidyType', e.target.value)}
                      className="flex-1 max-w-md px-3 py-2 border"
                    >
                      <option>Fixed Amount</option>
                      <option>Percentage</option>
                    </select>
                  </div>

                  {/* Subsidy Amount */}
                  <div className="flex items-center gap-8">
                    <label className="w-56 text-sm text-gray-700 text-right">
                      What is the subsidy amount or percentage?
                    </label>
                    <div className="flex gap-2 flex-1 max-w-md">
                      {formData.subsidyType === 'Fixed Amount' ? (
                        <>
                          <select
                            value={formData.subsidyCurrency}
                            onChange={(e) => handleInputChange('subsidyCurrency', e.target.value)}
                            className="w-20 px-2 py-2 border"
                          >
                            <option>GHS</option>
                            <option>USD</option>
                            <option>EUR</option>
                          </select>
                          <input
                            type="text"
                            value={formData.subsidyAmount}
                            onChange={(e) => handleInputChange('subsidyAmount', e.target.value)}
                            className="flex-1 px-3 py-2 border"
                          />
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            value={formData.subsidyPercentage}
                            onChange={(e) => handleInputChange('subsidyPercentage', e.target.value)}
                            className="w-16 px-3 py-2 border"
                          />
                          <input
                            type="text"
                            value={formData.subsidyAmount}
                            onChange={(e) => handleInputChange('subsidyAmount', e.target.value)}
                            className="flex-1 px-3 py-2 border"
                          />
                        </>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* Cut-off Time */}
              {isFoodDeliverySelected && (
                <div className="flex items-center gap-8">
                  <label className="w-56 text-sm text-gray-700 text-right">
                    Cut-off time:
                  </label>
                  <div className="flex gap-4 items-center">
                    <input
                      type="text"
                      value={formData.cutOffTime.start}
                      onChange={(e) => handleInputChange('cutOffTime', { ...formData.cutOffTime, start: e.target.value })}
                      className="w-24 px-3 py-2 border"
                    />
                    <span>-</span>
                    <input
                      type="text"
                      value={formData.cutOffTime.end}
                      onChange={(e) => handleInputChange('cutOffTime', { ...formData.cutOffTime, end: e.target.value })}
                      className="w-24 px-3 py-2 border"
                    />
                  </div>
                </div>
              )}

              {/* Save */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-black text-white rounded"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div className="p-8">
              
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-sm text-gray-700">
                  Team Members: <span className="font-medium">{users.length}</span>
                </h2>
                <button
                  onClick={() => setShowInviteForm(true)}
                  className="px-4 py-2 bg-orange-500 text-white rounded"
                >
                  + Invite User
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700">Phone</th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>

                  <tbody className="bg-white">
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td className="px-6 py-4 text-sm text-gray-900">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{user.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{user.phone}</td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-red-600 text-sm"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}

                    {showInviteForm && (
                      <tr className="bg-blue-50">
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            placeholder="Name"
                            value={newUser.name}
                            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                            className="w-full px-3 py-2 border"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="email"
                            placeholder="Email"
                            value={newUser.email}
                            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                            className="w-full px-3 py-2 border"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="tel"
                            placeholder="Phone"
                            value={newUser.phone}
                            onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                            className="w-full px-3 py-2 border"
                          />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={handleInviteUser}
                              className="px-4 py-1.5 bg-green-600 text-white rounded"
                            >
                              Send
                            </button>
                            <button
                              onClick={handleCancelInvite}
                              className="px-4 py-1.5 bg-red-600 text-white rounded"
                            >
                              Cancel
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
