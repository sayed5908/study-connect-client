import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import axiosSecure from '../../Api/axiosSecure';
import axios from 'axios';
import Swal from 'sweetalert2';

const UpdateAssignment = () => {

    const assignment = useLoaderData();
    const navigate = useNavigate();

     const {
    _id,
    title,
    thumbnail,
    marks,
    difficulty,
    dueDate,
    description,
  } = assignment;

  const handleUpdateAssignment = (e) =>{
    e.preventDefault();

    const form = e.target;

    const updatedAssignment = {
        title: form.title.value,
        thumbnail: form.thumbnail.value,
        marks: form.marks.value,
        difficulty: form.difficulty.value,
        dueDate: form.dueDate.value,
        description: form.description.value,
    }

    console.log(updatedAssignment);

    axios.put(`http://localhost:3000/assignment/${_id}`, updatedAssignment)
    .then(res =>{
        if (res.data.modifiedCount > 0) {
          Swal.fire({
            icon: "success",
            title: "Assignment Updated Successfully",
            timer: 1500,
            showConfirmButton: false,
          });

          navigate("/assignments");
        }
    })
    .catch(error => console.log(error))
  }
console.log(title);
    return (
        <div className="max-w-4xl mx-auto my-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        Update Assignment
      </h2>

      <form onSubmit={handleUpdateAssignment} className="space-y-5">

        <input
          type="text"
          name="title"
          defaultValue={title}
          className="input input-bordered w-full"
          placeholder="Title"
          required
        />

        <input
          type="text"
          name="thumbnail"
          defaultValue={thumbnail}
          className="input input-bordered w-full"
          placeholder="Thumbnail URL"
          required
        />

        <input
          type="number"
          name="marks"
          defaultValue={marks}
          className="input input-bordered w-full"
          placeholder="Marks"
          required
        />

        <select
          name="difficulty"
          defaultValue={difficulty}
          className="select select-bordered w-full"
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <input
          type="date"
          name="dueDate"
          defaultValue={dueDate}
          className="input input-bordered w-full"
          required
        />

        <textarea
          name="description"
          defaultValue={description}
          className="textarea textarea-bordered w-full"
          rows="5"
          placeholder="Description"
          required
        ></textarea>

        <button className="btn btn-primary w-full">
          Update Assignment
        </button>

      </form>
    </div>
    );
};

export default UpdateAssignment;