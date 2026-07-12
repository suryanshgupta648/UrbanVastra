import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '@mui/material/Button';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const jwt = localStorage.getItem("jwt");
      if (!jwt) {
        navigate("/login");
        return;
      }
      
      const response = await fetch("http://localhost:8081/api/users/profile", {
        headers: {
          "Authorization": `Bearer ${jwt}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setProfile({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          email: data.email || '',
          mobile: data.mobile || ''
        });
      } else {
        toast.error("Failed to load profile");
      }
    } catch (error) {
      toast.error("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const jwt = localStorage.getItem("jwt");
      const response = await fetch("http://localhost:8081/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${jwt}`
        },
        body: JSON.stringify({
          firstName: profile.firstName,
          lastName: profile.lastName,
          mobile: profile.mobile
        })
      });

      if (response.ok) {
        toast.success("Profile updated successfully!");
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      toast.error("Error updating profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="lg:grid lg:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="lg:col-span-1 mb-8 lg:mb-0">
          <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden sticky top-24">
            <div className="p-6 bg-indigo-50 border-b border-indigo-100">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                  {profile.firstName ? profile.firstName[0].toUpperCase() : 'U'}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{profile.firstName} {profile.lastName}</h2>
                  <p className="text-sm text-gray-500 truncate">{profile.email}</p>
                </div>
              </div>
            </div>
            <nav className="p-4 space-y-2">
              <button 
                onClick={() => setActiveTab('personal')}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'personal' ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                Personal Information
              </button>
              <button 
                onClick={() => setActiveTab('addresses')}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'addresses' ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                Manage Addresses
              </button>
              <button 
                onClick={() => navigate('/account/order')}
                className="w-full text-left px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                My Orders
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            {activeTab === 'personal' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Personal Information</h2>
                <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
                  
                  <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="firstName"
                          id="firstName"
                          value={profile.firstName}
                          onChange={handleInputChange}
                          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="lastName"
                          id="lastName"
                          value={profile.lastName}
                          onChange={handleInputChange}
                          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address (Read-only)</label>
                    <div className="mt-1">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={profile.email}
                        readOnly
                        className="block w-full rounded-md border-gray-200 bg-gray-50 text-gray-500 shadow-sm sm:text-sm p-3 border cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile Number</label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="mobile"
                        id="mobile"
                        value={profile.mobile}
                        onChange={handleInputChange}
                        placeholder="e.g. 9876543210"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      type="submit"
                      variant="contained" 
                      disabled={saving}
                      sx={{ bgcolor: "#4f46e5", "&:hover": { bgcolor: "#4338ca" }, py: 1.5, px: 4 }} 
                      className="font-bold rounded-lg shadow-md"
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Manage Addresses</h2>
                <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <p className="text-gray-500 mb-4">You have no saved addresses yet.</p>
                  <Button 
                    variant="outlined" 
                    sx={{ color: "#4f46e5", borderColor: "#4f46e5" }} 
                  >
                    + Add New Address
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
