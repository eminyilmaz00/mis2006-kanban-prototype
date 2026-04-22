import { useState } from 'react';
import { useAuth } from './AuthContext';
import KanbanBoard from './KanbanBoard';

const DashboardLayout = ({ title, children }) => {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <div>
          <h1 style={{ margin: 0 }}>{title}</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>Logged in as: <strong>{user.username}</strong> | Role: <strong>{user.role}</strong></p>
        </div>
        <button onClick={logout} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px' }}>
          Logout
        </button>
      </div>
      {children}
    </div>
  );
};

export const AdminDashboard = () => {
  const [dbStatus, setDbStatus] = useState('');

  // The function to push data to the live cloud
  const testDatabaseConnection = async () => {
    setDbStatus('Sending data to cloud...');
    try {
      // Your specific Firebase URL
      const firebaseUrl = 'https://kanban-952be-default-rtdb.firebaseio.com/tasks.json';
      
      const response = await fetch(firebaseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          taskName: "Database Integration Prototype", 
          completedBy: "Admin",
          status: "Success",
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setDbStatus('✅ Success! Data pushed to Firebase.');
      } else {
        setDbStatus('❌ Failed to push data. Check network.');
      }
    } catch (error) {
      setDbStatus('❌ Network error.');
    }
  };

  return (
    <DashboardLayout title="Admin Workspace">
      <div style={{ padding: '15px', backgroundColor: '#e6f7ff', border: '1px solid #91d5ff', borderRadius: '5px', marginBottom: '20px' }}>
        <h3>Live Database Test</h3>
        <p>Click below to push a test task directly to Firebase.</p>
        <button onClick={testDatabaseConnection} style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: '#1890ff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Push Test Data to Cloud
        </button>
        {dbStatus && <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{dbStatus}</p>}
      </div>
      
      <KanbanBoard />
    </DashboardLayout>
  );
};

export const StaffDashboard = () => (
  <DashboardLayout title="Staff Workspace">
    <KanbanBoard />
  </DashboardLayout>
);

export const UserDashboard = () => (
  <DashboardLayout title="Stakeholder View">
    <p style={{ marginTop: '20px' }}>Stakeholders have view-only access. Full board coming soon.</p>
  </DashboardLayout>
);