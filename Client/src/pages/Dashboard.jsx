
import { courses } from '../data/courses';
import { Link } from 'react-router-dom';
import StudentLayout from '../components/StudentLayout';

function Dashboard() {

  const enrolledCourses = courses.length;

  const completedCourses = courses.filter(
    (course) => course.progress === 100
  ).length;

  return (
    <StudentLayout>

      <div className="dashboard-header">
        <div>
          <h1>Welcome Back, Jumana! 💜</h1>
          <p>Continue your learning journey today.</p>
        </div>

        <div className="student-profile">
          👩‍🎓 Student
        </div>
      </div>

      <section className="stats-container">

        <div className="stat-card">
          <h3>📚</h3>
          <h2>{enrolledCourses}</h2>
          <p>Enrolled Courses</p>
        </div>

        <div className="stat-card">
          <h3>🏆</h3>
          <h2>{completedCourses}</h2>
          <p>Completed Courses</p>
        </div>

        <div className="stat-card">
          <h3>⏰</h3>
          <h2>24</h2>
          <p>Hours Learned</p>
        </div>

        <div className="stat-card">
          <h3>🎓</h3>
          <h2>01</h2>
          <p>Certificates</p>
        </div>

      </section>

      <section className="learning-section">

        <div className="learning-heading">
          <h2>My Learning 📚</h2>
          <p>Track your progress and continue learning.</p>
        </div>

        <div className="my-learning-container">

          {courses.map((course) => (
            <div className="my-learning-card" key={course.id}>

              <img src={course.image} alt={course.title} />

              <div className="my-learning-info">

                <h3>{course.title}</h3>
                <p>Instructor: {course.instructor}</p>

                <div className="progress-details">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>

                <p className="lesson-count">
                  {course.completedLessons} of {course.totalLessons} lessons completed
                </p>

                <Link
                  to={`/courses/${course.id}`}
                  className="continue-btn"
                >
                  Continue Learning →
                </Link>

              </div>
            </div>
          ))}

        </div>
      </section>

    </StudentLayout>
  );
}

export default Dashboard;
