import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FaCalendarAlt, FaStar } from "react-icons/fa";

const Latest = () => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetch("https://api-study-connect.onrender.com/assignments")
      .then((res) => res.json())
      .then((data) => setAssignments(data));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-800">
          Latest Assignments
        </h2>
        <p className="text-gray-500 mt-3">
          Check out the newest assignments shared by the community.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {assignments.slice(0, 3).map((assignment) => (
          <div
            key={assignment._id}
            className="card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
          >
            <figure>
              <img
                src={assignment.thumbnail}
                alt={assignment.title}
                className="h-56 w-full object-cover"
              />
            </figure>

            <div className="card-body">
              <div className="flex justify-between items-center">
                <span className="badge badge-primary">
                  {assignment.difficulty}
                </span>

                <span className="flex items-center gap-1 text-amber-500 font-semibold">
                  <FaStar />
                  {assignment.marks} Marks
                </span>
              </div>

              <h2 className="card-title mt-2">
                {assignment.title}
              </h2>

              <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
                <FaCalendarAlt />
                <span>Due: {assignment.dueDate}</span>
              </div>

              <div className="card-actions mt-5">
                <Link
                  to={`/assignment/${assignment._id}`}
                  className="btn btn-primary w-full"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <Link to="/assignments"
         className="btn w-full my-5 ">Show All Assignments</Link>
      </div>
    </section>
  );
};

export default Latest;