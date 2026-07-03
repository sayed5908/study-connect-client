import React, { useState } from "react";
import { useLoaderData } from "react-router";
import AssignmentCard from "./AssignmentCard";

const Assignments = () => {
  const assignments = useLoaderData();

  const [search, setSearch] = useState("");

  const filteredAssignments = assignments.filter((assignment) =>
    assignment.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <h1 className="text-5xl font-bold">
            Published Assignments
          </h1>

          <p className="mt-5 text-lg max-w-2xl mx-auto text-blue-100">
            Explore assignments created by the community, practice your
            skills, and collaborate with fellow learners.
          </p>

        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Search */}
        <div className="mb-10">
          <input
            type="text"
            placeholder="Search assignments..."
            className="input input-bordered w-full md:w-96"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Assignment Count */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold">
            {filteredAssignments.length} Assignments Available
          </h2>

          <p className="text-gray-500 mt-1">
            Choose an assignment and start learning.
          </p>
        </div>

        {/* Assignment Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredAssignments.map((assignment) => (
            <AssignmentCard
              key={assignment._id}
              assignment={assignment}
            />
          ))}
        </div>

      </div>

    </div>
  );
};

export default Assignments;