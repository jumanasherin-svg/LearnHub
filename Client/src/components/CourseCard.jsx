
import { Link } from 'react-router-dom';


function CourseCard({ course }) {
  return (
    <div className="course-card">

      <img
        src={course.image}
        alt={course.title}
      />

      <div className="course-info">

        <h3>{course.title}</h3>

        <p>Instructor: {course.instructor}</p>

        <p>{course.duration}</p>

        <h4>₹{course.price}</h4>

        <Link
  to={`/courses/${course.id}`}
  className="enroll-btn"
>
  View Course →
</Link>

      </div>

    </div>
  );
}

export default CourseCard;
