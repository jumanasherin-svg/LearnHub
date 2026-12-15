
import { useState } from 'react';
import StudentLayout from '../components/StudentLayout';

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);

  const handleSave = () => {
    alert('Settings saved successfully! 💜');
  };

  return (
    <StudentLayout>

      <div className="settings-page">

        <h1>Settings ⚙️</h1>
        <p>Manage your learning preferences.</p>

        <div className="settings-card">

          <h2>Notification Settings</h2>

          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            Receive course notifications
          </label>

          <label>
            <input
              type="checkbox"
              checked={emailUpdates}
              onChange={(e) => setEmailUpdates(e.target.checked)}
            />
            Receive email updates
          </label>

          <button onClick={handleSave}>
            Save Settings
          </button>

        </div>

      </div>

    </StudentLayout>
  );
}

export default Settings;
