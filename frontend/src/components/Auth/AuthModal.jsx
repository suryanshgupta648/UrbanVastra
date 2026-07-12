import React, { useState } from 'react';
import { Dialog, DialogContent, Button } from '@mui/material';
import { toast } from 'react-toastify';
import { XMarkIcon } from '@heroicons/react/24/outline';

const CustomInput = ({ label, ...props }) => (
  <div className="mb-5">
    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">{label}</label>
    <input 
      className="w-full px-0 py-2 bg-transparent border-0 border-b-2 border-gray-200 focus:ring-0 focus:border-gray-900 transition-all duration-300 text-gray-900 text-lg outline-none placeholder-gray-300"
      {...props}
    />
  </div>
);

const AuthModal = ({ open, handleClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fillTestCredentials = () => {
    setFormData({
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane.doe@example.com',
      password: 'Password123!'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const endpoint = isLogin ? '/auth/signin' : '/auth/signup';
      const body = isLogin 
        ? { email: formData.email, password: formData.password }
        : formData;

      const response = await fetch(`http://localhost:8081${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (response.ok && data.jwt) {
        localStorage.setItem("jwt", data.jwt);
        toast.success(data.message || (isLogin ? "Welcome back!" : "Account created successfully!"));
        handleClose();
        window.location.reload();
      } else {
        toast.error(data.message || "Authentication failed. Please check your credentials.");
      }
    } catch (error) {
      toast.error("Error connecting to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '0px',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }
      }}
    >
      <DialogContent className="p-0 m-0 overflow-hidden relative">
        <button 
          onClick={handleClose}
          className="absolute top-6 right-6 z-50 p-2 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <div className="flex flex-col md:flex-row min-h-[600px] bg-white">
          {/* Left Side: Premium Image Cover */}
          <div 
            className="hidden md:flex md:w-[45%] bg-cover bg-center relative" 
            style={{ backgroundImage: "url('http://localhost:5173/images/elegant_fashion_cover.jpg')" }} // Fallback to a highly elegant unspash image if local not found
          >
            {/* Using a highly aesthetic minimalist fashion image from Unsplash as the primary visual */}
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12">
              <h2 className="text-white text-3xl font-serif italic mb-4">Elegance Redefined</h2>
              <p className="text-gray-200 text-sm font-light tracking-wide leading-relaxed">
                Curated collections for the modern aesthete.
              </p>
            </div>
          </div>
          
          {/* Right Side: Form */}
          <div className="w-full md:w-[55%] p-10 sm:p-16 flex flex-col justify-center bg-white">
            <div className="max-w-sm mx-auto w-full">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-serif text-gray-900 mb-3">
                  {isLogin ? 'Sign In' : 'Create Account'}
                </h2>
                <p className="text-sm text-gray-500 font-light tracking-wide">
                  {isLogin ? 'Enter your details to access your account' : 'Join our exclusive community'}
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-2">
                {!isLogin && (
                  <div className="grid grid-cols-2 gap-6">
                    <CustomInput
                      required
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                    <CustomInput
                      required
                      label="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                )}
                
                <CustomInput
                  required
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                
                <CustomInput
                  required
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <div className="pt-8">
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={loading}
                    disableElevation
                    sx={{ 
                      bgcolor: "#111827", // gray-900
                      "&:hover": { bgcolor: "#000000" }, 
                      py: 1.8,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      borderRadius: '0px',
                    }}
                  >
                    {loading ? "Processing..." : (isLogin ? 'Sign In' : 'Join Us')}
                  </Button>
                </div>
              </form>

              <div className="mt-8 flex justify-center space-x-4 text-xs font-semibold tracking-widest text-gray-400 uppercase">
                 <button 
                    type="button" 
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setFormData({ firstName: '', lastName: '', email: '', password: '' });
                    }}
                    className="hover:text-gray-900 transition-colors focus:outline-none"
                  >
                    {isLogin ? 'Create Account' : 'Sign In instead'}
                  </button>
                  <span>|</span>
                  <button 
                    type="button" 
                    onClick={fillTestCredentials}
                    className="text-gray-400 hover:text-gray-900 transition-colors focus:outline-none"
                  >
                    Demo Credentials
                  </button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
