
import { courses } from '../data/courses';
import { Link } from 'react-router-dom';
import StudentLayout from '../components/StudentLayout';

function MyCourses() {

  return (
    <StudentLayout>

      <div className="my-courses-header">
        <h1>My Courses 📚</h1>
        <p>All your learning journeys in one place.</p>
      </div>

      <div className="my-courses-grid">

        {courses.map((course) => (

          <div className="my-course-card" key={course.id}>

            <img
              src={course.image}
              alt={course.title}
            />

            <div className="my-course-info">

              <h3>{course.title}</h3>

              <p>Instructor: {course.instructor}</p>

              <p>Duration: {course.duration}</p>

              <div className="progress-details">
                <span>Course Progress</span>
                <span>{course.progress}%</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${course.progress}%`
                  }}
                ></div>
              </div>

              <p>
                {course.completedLessons} / {course.totalLessons} lessons completed
              </p>

              <Link
                to={`/courses/${course.id}`}
                className="continue-btn"
              >
                {course.progress === 100
                  ? 'Review Course'
                  : 'Continue Learning →'}
              </Link>

            </div>

          </div>

        ))}

      </div>

    </StudentLayout>
  );
}

export default MyCourses;
