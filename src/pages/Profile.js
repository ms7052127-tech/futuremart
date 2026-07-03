import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Layout from '../components/common/Layout';
import { Card, PageHeader, Button, Input } from '../components/common/UI';
import { User, Mail, Phone, Lock, Store, MapPin, Save, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    businessName: user?.businessName || '',
    businessDescription: user?.businessDescription || '',
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      pincode: user?.address?.pincode || '',
    },
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const setAddr = (k) => (e) => setProfileForm({
    ...profileForm,
    address: { ...profileForm.address, [k]: e.target.value }
  });

  const roleColors = { admin: '#1a56db', vendor: '#7c3aed', customer: '#059669' };
  const color = roleColors[user?.role] || '#1a56db';

  const saveProfile = async () => {
    setSavingProfile(true);
    try {
      const { data } = await api.patch('/auth/profile', profileForm);
      updateUser(data.data.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      toast.error('Please fill all password fields'); return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match'); return;
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters'); return;
    }
    setSavingPassword(true);
    try {
      await api.patch('/auth/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password changed successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <Layout>
      <PageHeader title="My Profile" subtitle="Manage your account details" />

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20, alignItems: 'start' }}>

        {/* Left — Avatar Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card style={{ textAlign: 'center', padding: '32px 24px' }}>
            {/* Avatar */}
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: color + '20', border: `3px solid ${color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: 32, fontWeight: 700, color,
            }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>

            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 4 }}>{user?.name}</h2>
            <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 12 }}>{user?.email}</p>

            {/* Role badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700,
              background: color + '15', color,
              textTransform: 'capitalize',
            }}>
              <User size={12} />
              {user?.role}
            </div>

            {/* Vendor status */}
            {user?.role === 'vendor' && (
              <div style={{
                marginTop: 10, padding: '5px 14px', borderRadius: 20,
                fontSize: 12, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6,
                background: user?.vendorStatus === 'approved' ? 'var(--success-light)' : 'var(--warning-light)',
                color: user?.vendorStatus === 'approved' ? 'var(--success)' : '#92400e',
              }}>
                {user?.vendorStatus === 'approved' ? '✓ Approved Vendor' : `⏳ ${user?.vendorStatus}`}
              </div>
            )}
          </Card>

          {/* Quick info */}
          <Card>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-700)', marginBottom: 14 }}>Account Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Mail size={15} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'var(--gray-600)', wordBreak: 'break-all' }}>{user?.email}</span>
              </div>
              {user?.phone && (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Phone size={15} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'var(--gray-600)' }}>{user?.phone}</span>
                </div>
              )}
              {user?.role === 'vendor' && user?.businessName && (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Store size={15} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'var(--gray-600)' }}>{user?.businessName}</span>
                </div>
              )}
              {user?.address?.city && (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <MapPin size={15} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'var(--gray-600)' }}>{user?.address?.city}, {user?.address?.state}</span>
                </div>
              )}
              <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 4 }}>
                Joined: {new Date(user?.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            </div>
          </Card>
        </div>

        {/* Right — Edit Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Personal Info */}
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <User size={18} style={{ color }} />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--gray-800)' }}>Personal Information</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Input label="Full Name" value={profileForm.name}
                onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} />
              <Input label="Phone Number" placeholder="+91 9876543210" value={profileForm.phone}
                onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} />

              {/* Vendor fields */}
              {user?.role === 'vendor' && <>
                <Input label="Business Name" value={profileForm.businessName}
                  onChange={e => setProfileForm({ ...profileForm, businessName: e.target.value })}
                  containerStyle={{ gridColumn: '1/-1' }} />
                <Input label="Business Description" value={profileForm.businessDescription}
                  onChange={e => setProfileForm({ ...profileForm, businessDescription: e.target.value })}
                  containerStyle={{ gridColumn: '1/-1' }} />
              </>}
            </div>

            {/* Address */}
            <div style={{ marginTop: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <MapPin size={15} style={{ color: 'var(--gray-400)' }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--gray-600)' }}>Address</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Input label="Street" value={profileForm.address.street}
                  onChange={setAddr('street')} containerStyle={{ gridColumn: '1/-1' }} />
                <Input label="City" value={profileForm.address.city} onChange={setAddr('city')} />
                <Input label="State" value={profileForm.address.state} onChange={setAddr('state')} />
                <Input label="Pincode" value={profileForm.address.pincode} onChange={setAddr('pincode')} />
              </div>
            </div>

            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <Button loading={savingProfile} onClick={saveProfile}>
                <Save size={14} /> Save Changes
              </Button>
            </div>
          </Card>

          {/* Change Password */}
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <Lock size={18} style={{ color }} />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--gray-800)' }}>Change Password</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Current password */}
              <div style={{ position: 'relative' }}>
                <Input label="Current Password" type={showCurrent ? 'text' : 'password'}
                  placeholder="Enter current password"
                  value={passwordForm.currentPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} />
                <button type="button" onClick={() => setShowCurrent(!showCurrent)} style={{
                  position: 'absolute', right: 10, top: 30, background: 'none',
                  border: 'none', color: 'var(--gray-400)', cursor: 'pointer', padding: 4,
                }}>{showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}</button>
              </div>

              {/* New password */}
              <div style={{ position: 'relative' }}>
                <Input label="New Password" type={showNew ? 'text' : 'password'}
                  placeholder="Min 6 characters"
                  value={passwordForm.newPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} />
                <button type="button" onClick={() => setShowNew(!showNew)} style={{
                  position: 'absolute', right: 10, top: 30, background: 'none',
                  border: 'none', color: 'var(--gray-400)', cursor: 'pointer', padding: 4,
                }}>{showNew ? <EyeOff size={15} /> : <Eye size={15} />}</button>
              </div>

              {/* Confirm password */}
              <div style={{ position: 'relative' }}>
                <Input label="Confirm New Password" type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-enter new password"
                  value={passwordForm.confirmPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{
                  position: 'absolute', right: 10, top: 30, background: 'none',
                  border: 'none', color: 'var(--gray-400)', cursor: 'pointer', padding: 4,
                }}>{showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}</button>
              </div>

              {/* Password strength */}
              {passwordForm.newPassword && (
                <div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>Password strength</div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[1, 2, 3, 4].map(i => {
                      const strength = passwordForm.newPassword.length >= 6
                        ? passwordForm.newPassword.match(/[A-Z]/) ? 3
                          : passwordForm.newPassword.match(/[0-9]/) ? 2 : 1
                        : 0;
                      return (
                        <div key={i} style={{
                          flex: 1, height: 4, borderRadius: 2,
                          background: i <= strength
                            ? strength === 1 ? 'var(--danger)'
                              : strength === 2 ? 'var(--warning)'
                                : 'var(--success)'
                            : 'var(--gray-200)',
                          transition: 'var(--transition)',
                        }} />
                      );
                    })}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>
                    {passwordForm.newPassword.length < 6 ? 'Too short'
                      : passwordForm.newPassword.match(/[A-Z]/) ? '💪 Strong'
                        : passwordForm.newPassword.match(/[0-9]/) ? '👍 Medium'
                          : '😐 Weak — add numbers or uppercase'}
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <Button loading={savingPassword} onClick={savePassword} variant="secondary">
                <Lock size={14} /> Change Password
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
