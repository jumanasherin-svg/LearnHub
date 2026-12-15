import { courses } from '../data/courses';
import CourseCard from './CourseCard';

function Courses() {


  return (
    <section className="courses-section">

      <h2>Explore Our Courses</h2>

      <p className="courses-subtitle">
        Choose your next learning adventure.
      </p>

      <div className="courses-container">

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}

      </div>

    </section>
  );
}

export default Courses;
