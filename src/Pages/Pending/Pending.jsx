import { useLoaderData } from "react-router";
import PendingRow from "./PendingRow";

const Pending = () => {
  const submissions = useLoaderData();

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">

      <div className="text-center mb-10">

        <h1 className="text-5xl font-bold">
          Pending Assignments
        </h1>

        <p className="text-gray-500 mt-3">
          Review and evaluate submitted assignments.
        </p>

      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow">

        <table className="table">

          <thead className="bg-blue-600 text-white">

            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Assignment</th>
              <th>Marks</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

         <tbody>
  {submissions.length === 0 ? (
    <tr>
      <td colSpan="6" className="text-center text-3xl py-8 text-gray-500">
        No submissions found!
      </td>
    </tr>
  ) : (
    submissions.map((submission, index) => (
      <PendingRow
        key={submission._id}
        index={index}
        submission={submission}
      />
    ))
  )}
</tbody>

        </table>

      </div>

    </div>
  );
};

export default Pending;