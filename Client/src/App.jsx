import React, { useState, useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import Home from "./pages/Home";
import axios from "axios";

import { useDispatch, useSelector } from "react-redux";

import { setAllComponents, setAllUsers, setUserData } from "./redux/userSlice";

import Generate from "./pages/Generate";
import AdminDashBoard from "./pages/AdminDashBoard";
import AllComponents from "./pages/AllComponents";
import MyComponents from "./pages/MyComponents";
import Pricing from "./pages/Pricing";
import UserDashBoard from "./pages/UserDashboard";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import WriteArticle from "./pages/WriteArticle";

// Auth component
import Auth from "./components/Auth";
import VdoTutorial from "./pages/VdoTutorial";

export const ServerURL = "https://vui-kit-mern-1.onrender.com";

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.user.userData);

  const [AuthChecked, setAuthChecked] = useState(false);

  // =====================================================
  // CHECK CURRENT USER
  // =====================================================

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(ServerURL + "/api/user/curr-user", {
          withCredentials: true,
        });

        console.log("CURRENT USER:", res.data);

        dispatch(setUserData(res.data));

        setAuthChecked(true);
      } catch (error) {
        console.log(
          "CURRENT USER ERROR:",
          error.response?.data || error.message,
        );

        dispatch(setUserData(null));

        setAuthChecked(true);
      }
    };

    fetchUser();
  }, [dispatch]);

  // =====================================================
  // ADMIN REDIRECT
  // =====================================================

  useEffect(() => {
    if (!AuthChecked || !userData) return;

    if (userData.role === "admin" && window.location.pathname === "/") {
      navigate("/admin", {
        replace: true,
      });
    }
  }, [AuthChecked, userData, navigate]);

  // =====================================================
  // FETCH ALL USERS + COMPONENTS
  // =====================================================

  useEffect(() => {
    if (!userData) return;

    // ---------------------------------------------
    // ALL USERS
    // ---------------------------------------------

    const fetchAllUser = async () => {
      try {
        const userRes = await axios.get(ServerURL + "/api/user/all-users", {
          withCredentials: true,
        });

        dispatch(setAllUsers(userRes.data));
      } catch (error) {
        console.log("ALL USERS ERROR:", error.response?.data || error.message);

        dispatch(setAllUsers(null));
      }
    };

    // ---------------------------------------------
    // ALL COMPONENTS
    // ---------------------------------------------

    const fetchAllComponents = async () => {
      try {
        const compoRes = await axios.get(
          `${ServerURL}/api/component/all-components`,
          {
            withCredentials: true,
          },
        );

        dispatch(setAllComponents(compoRes.data));
      } catch (error) {
        console.log(
          "ALL COMPONENTS ERROR:",
          error.response?.data || error.message,
        );

        dispatch(setAllComponents(null));
      }
    };

    fetchAllUser();
    fetchAllComponents();
  }, [userData, dispatch]);

  // =====================================================
  // AUTH CHECK LOADING
  // =====================================================

  if (!AuthChecked) {
    return (
      <div className="fixed inset-0 bg-[#040f12] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#ff7a18]/30 border-t-[#ff7a18] rounded-full animate-spin mx-auto mb-4" />

          <p className="text-[#ffb347] text-sm">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ROUTES
  // =====================================================

  return (
    <>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* GENERATE */}
        <Route path="/generate" element={<Generate />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminDashBoard />} />

        {/* USER DASHBOARD */}
        <Route path="/dashboard" element={<UserDashBoard />} />

        {/* COMPONENTS */}
        <Route path="/components" element={<AllComponents />} />

        {/* MY COMPONENTS */}
        <Route path="/my-components" element={<MyComponents />} />

        {/* PRICING */}
        <Route path="/pricing" element={<Pricing />} />

        {/* BLOG */}
        <Route path="/blog" element={<Blog />} />

        {/* BLOG DETAIL */}
        <Route path="/blog/:slug" element={<BlogDetail />} />

        {/* WRITE ARTICLE */}
        <Route path="/article" element={<WriteArticle />} />

        {/* ================================================= */}
        {/* RESET PASSWORD */}
        {/* ================================================= */}

        <Route
          path="/reset-password/:token"
          element={<Auth onClose={() => navigate("/")} />}
        />
        <Route path="/vdo-tutorial" element={<VdoTutorial />} />
      </Routes>
    </>
  );
};

export default App;
