
import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Loading from "./components/Loading";

const Home = lazy(() => import("./pages/Home"));
const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const Register = lazy(() => import("./pages/Register"));
const MyRegistrations = lazy(() => import("./pages/MyRegistrations"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const ManageEvent = lazy(() => import("./pages/ManageEvent"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/dashboard"
            element={<StudentDashboard />} />

          <Route path="/events"
            element={<Events />} />

          <Route path="/events/:id"
            element={<EventDetails />} />

          <Route path="/register/:id"
            element={<Register />} />

          <Route path="/my-registrations"
            element={<MyRegistrations />} />

          <Route path="/admin"
            element={<AdminDashboard />} />

          <Route path="/admin/add"
            element={<ManageEvent />} />

          <Route path="/admin/edit/:id"
            element={<ManageEvent />} />

          <Route path="*"
            element={<NotFound />} />

        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
