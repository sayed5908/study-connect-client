import React, { use } from "react";
import { Link } from "react-router";
import {
  FaBookOpen,
  FaEdit,
  FaTrashAlt,
  FaCalendarAlt,
  FaStar,
} from "react-icons/fa";
import { AuthContext } from "../../Provider/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const AssignmentCard = ({ assignment }) => {


  const handleDelete = (_id) =>{
     Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to recover this assignment!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  }).then(result => {
    if(result.isConfirmed) {
      axios.delete(`http://localhost:3000/assignment/${_id}`)
      .then(res =>{
        if(res.data.deletedCount){
          Swal.fire({
              icon: "success",
              title: "Deleted Successfully",
              timer: 1500,
              showConfirmButton: false,
            }).then(() => {
              window.location.reload();
            });
        }
      })
      .catch(error => console.log(error));
    }
  })
  }

  const {user} = use(AuthContext)
  const {
    _id,
    title,
    thumbnail,
    marks,
    difficulty,
    description,
    dueDate,
    creatorEmail,
    createdAt,
  } = assignment;

  const isOwner = creatorEmail == user?.email;
  // console.log(assignment);

  const badgeColor = {
    Easy: "badge-success",
    Medium: "badge-warning",
    Hard: "badge-error",
  };

  return (
    <div className="card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 rounded-2xl overflow-hidden">

      {/* Image */}
      <figure>
        <img
          src={thumbnail}
          alt={title}
          className="h-56 w-full object-cover"
        />
      </figure>

      {/* Body */}
      <div className="card-body">

        <div className="flex justify-between items-center">

          <span
            className={`badge ${
              badgeColor[difficulty] || "badge-neutral"
            } badge-outline`}
          >
            {difficulty}
          </span>

          <span className="flex items-center gap-1 font-semibold text-blue-600">
            <FaStar />
            {marks} Marks
          </span>

        </div>

        <h2 className="card-title text-2xl mt-2">
          {title}
        </h2>

        <p className="text-gray-500">
          {description.slice(0, 90)}...
        </p>

        <div className="flex justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <FaCalendarAlt />
          Due: {new Date(dueDate).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-2 text-sm text-blue-500 mt-2">
            <FaCalendarAlt />
          Published: {new Date(createdAt).toLocaleDateString()}
          </div>
          
        </div>

        <div className="divider my-2"></div>

        <div className="grid grid-cols-3 gap-2">

          <Link
          
            to={`/assignment/${_id}`}
            className="btn btn-primary "
          >
            <FaBookOpen /><span>View</span>
          </Link>

          <Link
            to={`/updateAssignment/${_id}`}
            className={`btn btn-warning ${!isOwner ? "btn-disabled" : ""}`}
          >
            <FaEdit /><span>Edit</span>
          </Link>

          <button onClick={()=> handleDelete(_id)} className={`btn btn-error text-white ${!isOwner ? "btn-disabled" : ""}`}>
            <FaTrashAlt /> <span>Delete</span>
          </button>

        </div>

      </div>

    </div>
  );
};

export default AssignmentCard;