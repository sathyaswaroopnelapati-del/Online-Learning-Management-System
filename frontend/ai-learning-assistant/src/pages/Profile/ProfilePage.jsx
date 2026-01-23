import React, { useState, useEffect } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Spinner from '../../components/common/Spinner'
import authService from '../../services/authService'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import { User, Mail, Lock, ChevronDown, ChevronUp, Shield, Calendar, Clock } from "lucide-react"

const ProfilePage = () => {
  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [accountCreated, setAccountCreated] = useState(null);
  
  const { user } = useAuth();

  // Fetch user profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await authService.getProfile();
        setUsername(response.data.username);
        setEmail(response.data.email);
        
        // Set account creation date
        if (response.data.createdAt) {
          setAccountCreated(new Date(response.data.createdAt));
        } else if (user?.createdAt) {
          setAccountCreated(new Date(user.createdAt));
        }
        
      } catch (error) {
        toast.error('Failed to load profile');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  // Format date nicely
  const formatDate = (date) => {
    if (!date) return 'N/A';
    
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format time since creation
  const formatTimeSince = (date) => {
    if (!date) return 'N/A';
    
    const now = new Date();
    const created = new Date(date);
    const diffTime = Math.abs(now - created);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  // Handle password change
  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    // Validation
    if (newPassword !== confirmNewPassword) {
      toast.error('New passwords do not match');
      return;
    }
    
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }

    setPasswordLoading(true);
    try {
      await authService.changePassword({
        currentPassword,
        newPassword
      });
      
      toast.success('Password changed successfully');
      
      // Clear form and close
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setShowPasswordForm(false);
      
    } catch (error) {
      toast.error(error.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <PageHeader title="Profile Settings" />

      <div className='space-y-6'>
        {/* User Information Card */}
        <div className='bg-white/80 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-sm p-6'>
          <div className='flex items-center gap-3 mb-6'>
            <div className='w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center'>
              <User className='w-5 h-5 text-emerald-600' />
            </div>
            <div>
              <h2 className='text-lg font-semibold text-slate-900'>{username}</h2>
              <p className='text-sm text-slate-500'>{email}</p>
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='bg-slate-50 border border-slate-200 rounded-xl p-4'>
              <div className='flex items-center gap-3 mb-2'>
                <div className='w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center'>
                  <User className='w-4 h-4 text-slate-600' />
                </div>
                <div>
                  <p className='text-xs font-medium text-slate-600'>Username</p>
                  <p className='text-sm font-semibold text-slate-900'>{username}</p>
                </div>
              </div>
            </div>

            <div className='bg-slate-50 border border-slate-200 rounded-xl p-4'>
              <div className='flex items-center gap-3 mb-2'>
                <div className='w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center'>
                  <Mail className='w-4 h-4 text-slate-600' />
                </div>
                <div>
                  <p className='text-xs font-medium text-slate-600'>Email Address</p>
                  <p className='text-sm font-semibold text-slate-900'>{email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className='bg-white/80 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-sm p-6'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center'>
                <Shield className='w-5 h-5 text-amber-600' />
              </div>
              <div>
                <h3 className='text-lg font-semibold text-slate-900'>Security</h3>
                <p className='text-sm text-slate-500'>Manage your account security</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowPasswordForm(!showPasswordForm)}
              className='group flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded-xl transition-all duration-200'
            >
              {showPasswordForm ? (
                <>
                  <ChevronUp className='w-4 h-4' />
                  <span>Hide</span>
                </>
              ) : (
                <>
                  <ChevronDown className='w-4 h-4' />
                  <span>Change Password</span>
                </>
              )}
            </button>
          </div>

          {/* Password Form - Collapsible */}
          {showPasswordForm && (
            <div className='mt-6 pt-6 border-t border-slate-200'>
              <form onSubmit={handleChangePassword} className='space-y-4'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                  <div>
                    <label className='block text-xs font-medium text-slate-700 mb-2'>
                      Current Password
                    </label>
                    <div className='relative'>
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                        <Lock className='h-4 w-4 text-slate-400' />
                      </div>
                      <input
                        type='password'
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                        className='w-full h-10 pl-10 pr-3 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm'
                        placeholder='Current password'
                      />
                    </div>
                  </div>

                  <div>
                    <label className='block text-xs font-medium text-slate-700 mb-2'>
                      New Password
                    </label>
                    <div className='relative'>
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                        <Lock className='h-4 w-4 text-slate-400' />
                      </div>
                      <input
                        type='password'
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        className='w-full h-10 pl-10 pr-3 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm'
                        placeholder='New password'
                      />
                    </div>
                  </div>

                  <div>
                    <label className='block text-xs font-medium text-slate-700 mb-2'>
                      Confirm Password
                    </label>
                    <div className='relative'>
                      <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                        <Lock className='h-4 w-4 text-slate-400' />
                      </div>
                      <input 
                        type='password'
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        required
                        className='w-full h-10 pl-10 pr-3 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm'
                        placeholder='Confirm new password'
                      />
                    </div>
                  </div>
                </div>

                <div className='flex items-center gap-3 pt-2'>
                  <Button 
                    type='submit' 
                    disabled={passwordLoading}
                    className='px-6'
                  >
                    {passwordLoading ? (
                      <>
                        <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2' />
                        Updating...
                      </>
                    ) : (
                      'Update Password'
                    )}
                  </Button>
                  
                  <button
                    type='button'
                    onClick={() => {
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmNewPassword('');
                      setShowPasswordForm(false);
                    }}
                    className='px-4 py-2 text-sm text-slate-600 hover:text-slate-900 font-medium'
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Password Requirements Hint */}
          {showPasswordForm && (
            <div className='mt-4 p-3 bg-slate-50 border border-slate-200 rounded-lg'>
              <p className='text-xs text-slate-600'>
                <span className='font-semibold'>Password requirements:</span> At least 6 characters
              </p>
            </div>
          )}
        </div>

        {/* Account Info Card */}
        <div className='bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-6'>
          <h4 className='text-sm font-semibold text-slate-900 mb-3'>Account Information</h4>
          <div className='space-y-3'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <Calendar className='w-4 h-4 text-slate-500' />
                <span className='text-sm text-slate-600'>Account Created</span>
              </div>
              <div className='text-right'>
                <p className='text-sm font-medium text-slate-900'>{formatDate(accountCreated)}</p>
                <p className='text-xs text-slate-500'>{formatTimeSince(accountCreated)}</p>
              </div>
            </div>
            
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <Clock className='w-4 h-4 text-slate-500' />
                <span className='text-sm text-slate-600'>Last Login</span>
              </div>
              <span className='text-sm font-medium text-slate-900'>Recently</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage