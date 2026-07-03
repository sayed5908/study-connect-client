import { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";

const PendingRow = ({ submission, index }) => {
  const { user } = use(AuthContext)
  const {
    _id,
    assignmentTitle,
    examineeName,
    submittedAt,
    status,
    docs,
    note,
    marks,
  } = submission;


  const handleSubmittedMarks = (e) => {
    e.preventDefault();

    const form = e.target;
    const givenMarks = form.marks.value;
    const givenFeedback = form.feedback.value;

    // console.log(givenMarks, givenFeedback);

    const updatedData =
    {
      obtainedMarks: Number(givenMarks),
      feedback: givenFeedback,
      status: "completed",
      examiner: user?.displayName,
      docs: docs,
      note: note,
    };

    // console.log(submittedDocument);

    //save it to db
    axios.patch(
      `http://localhost:3000/submittedAssignments/${_id}`,
      updatedData
    )
      .then((res) => {
        if(res.data.modifiedCount){
           Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Assignment evaluated successfully!",
                    showConfirmButton: false,
                    timer: 1500
                  }).then(() => {
                    window.location.reload();
                  })
                  document.getElementById("my_modal_5").close();
        }
        
      })
      .catch(error => {
        console.log(error);
      })

    }

    return (
      <tr>

        <td>{index + 1}</td>

        <td>{examineeName}</td>

        <td>{assignmentTitle}</td>
        <td>{marks}</td>

        <td>
          {new Date(submittedAt).toLocaleDateString()}
        </td>

        <td>

          <span className="badge badge-warning">
            {status}
          </span>

        </td>

        <td>

          {/* Open the modal using document.getElementById('ID').showModal() method */}
          <button className="btn btn-primary" onClick={() => document.getElementById('my_modal_5').showModal()}>Give Marks</button>
          <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
              <h3 className="text-xl font-bold">{assignmentTitle}</h3>

              <div className="mt-4">
                <p className="font-medium mb-2">Submitted Document</p>

                <a
                  href={docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline break-all"
                >
                  Open Document
                </a>
              </div>

              <form onSubmit={handleSubmittedMarks} className="mt-6">
                <label className="label">
                  <span className="label-text font-medium">Marks</span>
                </label>

                <input
                  type="number"
                  name="marks"
                  placeholder="Enter obtained marks"
                  className="input input-bordered w-full"
                  min="0"
                  required
                />

                <label className="label">
                  <span className="label-text font-medium">Feedback</span>
                </label>


                <textarea
                  type="text"
                  name="feedback"
                  placeholder="Enter feedback"
                  className="input input-bordered w-full"
                  required>
                </textarea>

                <div className="modal-action">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => document.getElementById("my_modal_5").close()}
                  >
                    Close
                  </button>

                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </dialog>

        </td>

      </tr>
    );
  };

  export default PendingRow;