
import { useState } from 'react';
import StudentLayout from '../components/StudentLayout';
import { courses } from '../data/courses';

function Profile() {

  const [name, setName] = useState('Jumana');
  const [email, setEmail] = useState('jumana@example.com');
  const [isEditing, setIsEditing] = useState(false);

  const completedCourses = courses.filter(
    (course) => course.progress === 100
  ).length;

  return (
    <StudentLayout>

      <div className="profile-page">

        <div className="profile-header">
          <h1>My Profile 👩‍🎓</h1>
          <p>Manage your personal information.</p>
        </div>

        <div className="profile-card">

          <div className="profile-avatar">
            👩‍🎓
          </div>

          {isEditing ? (
            <div className="profile-form">

              <label>Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button onClick={() => setIsEditing(false)}>
                Save Changes
              </button>

            </div>
          ) : (
            <div className="profile-info">
              <h2>{name}</h2>
              <p>{email}</p>
              <span>LearnHub Student</span>

              <button onClick={() => setIsEditing(true)}>
                Edit Profile ✏️
              </button>
            </div>
          )}

        </div>

        <div className="profile-stats">

          <div>
            <h2>{courses.length}</h2>
            <p>Enrolled Courses</p>
          </div>

          <div>
            <h2>{completedCourses}</h2>
            <p>Completed Courses</p>
          </div>

        </div>

      </div>

    </StudentLayout>
  );
}

export default Profile;
