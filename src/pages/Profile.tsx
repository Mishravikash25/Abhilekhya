import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import './Profile.css';

export const Profile: React.FC = () => {
  const { token, user } = useAuth();
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetch('http://localhost:5000/api/users/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        setProfileData(data.profile);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [token]);

  if (loading) return <div className="profile-page"><p>Loading profile...</p></div>;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account and view history</p>
      </div>
      
      <div className="profile-grid">
        <Card className="profile-card">
          <h3>Account Information</h3>
          <div className="info-row"><strong>Name:</strong> <span>{user?.name}</span></div>
          <div className="info-row"><strong>Email:</strong> <span>{user?.email}</span></div>
          <div className="info-row"><strong>Role:</strong> <span className="badge">{user?.role}</span></div>
        </Card>

        {user?.role === 'STUDENT' && (
          <Card className="profile-card">
            <h3>Purchase History</h3>
            {profileData?.purchases?.length > 0 ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Date</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {profileData.purchases.map((p: any) => (
                    <tr key={p.id}>
                      <td>{p.title}</td>
                      <td>{p.date}</td>
                      <td>${p.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="no-data">No purchases yet.</p>
            )}
          </Card>
        )}

        {user?.role === 'SELLER' && (
          <Card className="profile-card">
            <h3>Upload History</h3>
            <p><strong>Total Earnings:</strong> ${profileData?.totalEarnings?.toFixed(2)}</p>
            <br />
            {profileData?.uploads?.length > 0 ? (
               <table className="data-table">
                <thead>
                  <tr>
                    <th>Resource</th>
                    <th>Downloads</th>
                    <th>Earnings</th>
                  </tr>
                </thead>
                <tbody>
                  {profileData.uploads.map((u: any) => (
                    <tr key={u.id}>
                      <td>{u.title}</td>
                      <td>{u.downloads}</td>
                      <td>${u.earnings.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="no-data">No uploads yet.</p>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};
