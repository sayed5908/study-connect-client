import { use, useState } from "react";
import DatePicker from "react-datepicker";
import { FaPlusCircle } from "react-icons/fa";
import "react-datepicker/dist/react-datepicker.css";
import { AuthContext } from "../../Provider/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const CreateAssignment = () => {
  const [dueDate, setDueDate] = useState(new Date());

  const { user } = use(AuthContext);
  const navigate = useNavigate();

  const handleCreateAssignment = (e) => {
    e.preventDefault();

    const form = e.target;

    const assignment = {
      title: form.title.value,
      thumbnail: form.thumbnail.value,
      marks: parseInt(form.marks.value),
      difficulty: form.difficulty.value,
      description: form.description.value,
      dueDate,
      createdAt: new Date().toISOString(),
      creatorEmail: user?.email,
      creatorName: user?.displayName,
    };

    // Send to Database
    axios.post("https://api-study-connect.onrender.com/assignment", assignment)
      .then(result => {
        if (result.data.insertedId) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Your assignment has been created successfully",
            showConfirmButton: false,
            timer: 1500

          });
          navigate("/assignments");
        }
      })
      .catch(error)

    form.reset();
    setDueDate(new Date());
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">

      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl">

          {/* Left Side */}

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 text-white p-10 flex flex-col justify-center">

            <h1 className="text-5xl font-bold mb-5">
              Create Assignment
            </h1>

            <p className="text-lg opacity-90 mb-8">
              Create engaging assignments for your friends and help
              them improve through collaborative learning.
            </p>

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
              alt=""
              className="w-80 mx-auto"
            />

          </div>

          {/* Right Side */}

          <div className="p-10">

            <h2 className="text-3xl font-bold mb-8">
              Assignment Details
            </h2>

            <form
              onSubmit={handleCreateAssignment}
              className="space-y-5"
            >

              {/* Title */}

              <div>
                <label className="font-semibold">
                  Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Assignment title"
                  className="input input-bordered w-full mt-2"
                  required
                />
              </div>

              {/* Thumbnail */}

              <div>
                <label className="font-semibold">
                  Thumbnail URL
                </label>

                <input
                  type="text"
                  name="thumbnail"
                  placeholder="https://..."
                  className="input input-bordered w-full mt-2"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">

                {/* Marks */}

                <div>
                  <label className="font-semibold">
                    Marks
                  </label>

                  <input
                    type="number"
                    name="marks"
                    placeholder="100"
                    className="input input-bordered w-full mt-2"
                    required
                  />
                </div>

                {/* Difficulty */}

                <div>
                  <label className="font-semibold">
                    Difficulty
                  </label>

                  <select
                    name="difficulty"
                    className="select select-bordered w-full mt-2"
                    required
                  >
                    <option value="">Select</option>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>

              </div>

              {/* Due Date */}

              <div>
                <label className="font-semibold block mb-2">
                  Due Date
                </label>

                <DatePicker
                  selected={dueDate}
                  onChange={(date) => setDueDate(date)}
                  className="input input-bordered w-full"
                  minDate={new Date()}
                />
              </div>

              {/* Description */}

              <div>

                <label className="font-semibold">
                  Description
                </label>

                <textarea
                  name="description"
                  rows="5"
                  placeholder="Write assignment description..."
                  className="textarea textarea-bordered w-full mt-2"
                  required
                ></textarea>

              </div>

              {/* Button */}

              <button
                className="btn bg-blue-600 hover:bg-blue-700 border-none text-white w-full"
              >
                <FaPlusCircle />

                Create Assignment
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CreateAssignment;