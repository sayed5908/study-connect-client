import React from "react";
import { useLoaderData } from "react-router";

const MyAttempt = () => {
  const attempts = useLoaderData();

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">

          <h1 className="text-5xl font-bold">
            My Attempts
          </h1>

          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Track all of your submitted assignments and check your evaluation results.
          </p>

        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">

        <div className="flex justify-between items-center mb-6">

          <div>
            <h2 className="text-3xl font-bold">
              Submitted Assignments
            </h2>

            <p className="text-gray-500 mt-1">
              Total Attempts: {attempts.length}
            </p>
          </div>

        </div>

        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">

          <table className="table">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th>#</th>
                <th>Assignment</th>
                <th>Total Marks</th>
                <th>Obtained</th>
                <th>Status</th>
                <th>Feedback</th>
              </tr>

            </thead>

            <tbody>

              {attempts.length > 0 ? (
                attempts.map((attempt, index) => (
                  <tr key={attempt._id} className="hover">

                    <td>{index + 1}</td>

                    <td className="font-semibold">
                      {attempt.assignmentTitle}
                    </td>

                    <td>{attempt.marks}</td>

                    <td>
                      {attempt.status === "completed"
                        ? attempt.obtainedMarks
                        : (
                          <span className="text-orange-500 font-medium">
                            Pending
                          </span>
                        )}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          attempt.status === "completed"
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {attempt.status}
                      </span>
                    </td>

                    <td className="max-w-xs">
                      {attempt.status === "completed"
                        ? attempt.feedback
                        : (
                          <span className="italic text-gray-400">
                            Waiting for evaluation...
                          </span>
                        )}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-16">

                    <h2 className="text-2xl font-bold">
                      No Attempts Yet
                    </h2>

                    <p className="text-gray-500 mt-2">
                      You haven't submitted any assignments yet.
                    </p>

                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
};

export default MyAttempt;