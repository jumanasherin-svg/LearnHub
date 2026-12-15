
import { useParams } from 'react-router-dom';
import { courses } from '../data/courses';

function CourseDetails() {

  const { id } = useParams();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return <h2>Course not found!</h2>;
  }

  return (
    <div className="details-page">

      <img src={course.image} alt={course.title} />

      <h1>{course.title}</h1>

      <p>{course.description}</p>

      <h3>Instructor: {course.instructor}</h3>

      <h3>Duration: {course.duration}</h3>

      <h2>₹{course.price}</h2>

      <h3>What you will learn</h3>

      <ul>
        {course.topics.map((topic, index) => (
          <li key={index}>{topic}</li>
        ))}
      </ul>

      <button>Enroll Now</button>

    </div>
  );
}

export default CourseDetails;
