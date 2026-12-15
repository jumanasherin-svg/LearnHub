
import { courses } from '../data/courses';
import CourseCard from '../components/CourseCard';

function ExploreCourses() {
  return (
    <div className="explore-page">

      <div className="explore-header">
        <span>💜 Discover Your Potential</span>

        <h1>Explore Our Courses</h1>

        <p>
          Find the perfect course to learn new skills
          and achieve your goals.
        </p>
      </div>

      <div className="explore-container">

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}

      </div>

    </div>
  );
}

export default ExploreCourses;
