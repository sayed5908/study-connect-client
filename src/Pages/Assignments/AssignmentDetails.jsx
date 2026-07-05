import React, { use, useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import {
  FaCalendarAlt,
  FaStar,
  FaSignal,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";
import { AuthContext } from "../../Provider/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";

const AssignmentDetails = () => {
  const assignment = useLoaderData();
  const navigate = useNavigate();
  const {user} = use(AuthContext)
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {

    if (!user?.email) return;

    axios.get("https://api-study-connect.onrender.com/submittedAssignments/check", {
      params: {
        assignmentId: assignment._id,
        email: user?.email
      },
    })
    .then(res => setSubmitted(res.data));
  }, [assignment._id, user?.email])

  const {
    title,
    thumbnail,
    description,
    difficulty,
    marks,
    dueDate,
    creatorName,
    creatorEmail,
    createdAt,
  } = assignment;

  const handleSubmitAssignment = e =>{
    e.preventDefault();
    const form = e.target;
    const docs = form.docs.value;
    const note = form.note.value;

    
  const submission = {
  assignmentId: assignment._id,
  assignmentTitle: assignment.title,
  marks: marks,

  docs: docs,
  note: note,

  examineeEmail: user?.email,
  examineeName: user?.displayName,

  status: "pending",

  submittedAt: new Date().toISOString(),
};

axios.post("https://api-study-connect.onrender.com/submittedAssignments",submission)
.then(res => {
  if(res.data.insertedId){
        document.getElementById("take_assignment").close();

        Swal.fire({
          position: "center",
          icon: "success",
          title: "Your assignment has been submitted successfully",
          showConfirmButton: false,
          timer: 1500
        });
        setSubmitted(res.data);
        form.reset();
    }
})
.catch(error);

 }

  return (
    <div className="bg-slate-50 min-h-screen py-10">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Cover Image */}

        <img
          src={thumbnail}
          alt={title}
          className="w-full h-[450px] object-cover"
        />

        {/* Content */}

        <div className="p-10">

          <div className="flex flex-col lg:flex-row justify-between gap-8">

            {/* Left */}

            <div className="flex-1">

              <h1 className="text-4xl font-bold">
                {title}
              </h1>

              <p className="text-gray-600 mt-6 leading-8">
                {description}
              </p>

            </div>

            {/* Right */}

            <div className="lg:w-80">

              <div className="bg-slate-100 rounded-2xl p-6 space-y-5">

                <div className="flex justify-between">

                  <span className="font-semibold">
                    Difficulty
                  </span>

                  <span className="badge badge-primary">
                    {difficulty}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="flex items-center gap-2">

                    <FaStar />

                    Marks

                  </span>

                  <span>{marks}</span>

                </div>

                <div className="flex justify-between">

                  <span className="flex items-center gap-2">

                    <FaCalendarAlt />

                    Due Date

                  </span>

                  <span>
                    {new Date(dueDate).toLocaleDateString()}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Created</span>

                  <span>
                    {new Date(createdAt).toLocaleDateString()}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Creator */}

          <div className="mt-10 bg-blue-50 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-5">
              Assignment Creator
            </h2>

            <div className="space-y-3">

              <p className="flex items-center gap-3">

                <FaUser />

                {creatorName}

              </p>

              <p className="flex items-center gap-3">

                <FaEnvelope />

                {creatorEmail}

              </p>

            </div>

          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4 mt-10">

            <button onClick={() => navigate(-1)} className="btn btn-outline">
              Back
            </button>

           <button
  disabled={submitted}
  onClick={() =>
    document.getElementById("take_assignment").showModal()
  }
  className={`btn border-none ${
    submitted
      ? "!bg-gray-500 !text-white !border-red-500 opacity-100 cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700 text-white"
  }`}
>
  {submitted ? "Already Submitted" : "Take Assignment"}
</button>

          </div>

        </div>

      </div>

      {/* Modal */}

      <dialog
        id="take_assignment"
        className="modal"
      >

        <div className="modal-box">

          <h3 className="font-bold text-2xl mb-6">
            Submit Assignment
          </h3>

          <form onSubmit={handleSubmitAssignment} className="space-y-5">

            <input
              type="text"
              name="docs"
              defaultValue={submitted?.docs || ""}
              placeholder="Google Docs Link"
              className="input input-bordered w-full"
            />

            <textarea
              className="textarea textarea-bordered w-full"
              rows="5"
              name="note"
              defaultValue={submitted?.note || ""}
              placeholder="Quick Note"
            ></textarea>

            <button type="submit" className="btn bg-blue-600 text-white w-full">
              Submit Assignment
            </button>

          </form>

        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>

      </dialog>

    </div>
  );
};
export default AssignmentDetails;