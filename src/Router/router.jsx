import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from '../Layout/MainLayout';
import Home from '../Pages/Home/Home';
import Register from '../Pages/Register/Register';
import Login from '../Pages/Login/Login';
import CreateAssignment from '../Pages/CreateAssignment/CreateAssignment';
import PrivateRoutes from '../Routes/PrivateRoutes';
import Assignments from '../Pages/Assignments/Assignments';
import AssignmentDetails from '../Pages/Assignments/AssignmentDetails';
import Pending from '../Pages/Pending/Pending';
import MyAttempt from '../Pages/MyAttempt/MyAttempt';
import UpdateAssignment from '../Pages/UpdateAssignment/UpdateAssignment';


const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        path: '/',
        Component: Home,
      },
      {
        path: '/register',
        Component: Register
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/createAssignment',
        element: <PrivateRoutes><CreateAssignment></CreateAssignment></PrivateRoutes>
      },
      {
        path: '/assignments',
        Component: Assignments,
        loader: () => fetch('https://api-study-connect.onrender.com/assignments')
      },
      {
        path: '/assignment/:id',
        Component: AssignmentDetails,
        loader: ({ params }) => fetch(`https://api-study-connect.onrender.com/assignments/${params.id}`)
      },
      {
        path: '/pendingAssignment',
        element: <PrivateRoutes><Pending></Pending></PrivateRoutes>,
        loader: () => fetch('https://api-study-connect.onrender.com/submittedAssignments')
      },
      {
        path: '/myAttempts/:email',
        element: <PrivateRoutes><MyAttempt></MyAttempt></PrivateRoutes>,
        loader: ({ params }) =>
          fetch(`https://api-study-connect.onrender.com/myAttempts/${params.email}`, {
            credentials: "include",
          })
      },
      {
        path: '/updateAssignment/:id',
        element: <PrivateRoutes><UpdateAssignment></UpdateAssignment></PrivateRoutes>,
        loader: ({ params }) => fetch(`https://api-study-connect.onrender.com/assignments/${params.id}`)
      },
    ]
  },
]);
export default router;