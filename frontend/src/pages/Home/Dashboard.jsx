
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../component/layouts/DashboardLayout";
import axiosInstance from "../../utils/axiosinstance";
import { LuPlus } from "react-icons/lu";
import { API_PATHS } from "../../utils/apiPaths";
import SummaryCard from "../../component/Cards/SummaryCard";
import Modal from "../../component/Modal";
import { CARD_BG } from "../../utils/data";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import CreateSessionForm from "./CreateSessionForm";

const Dashboard = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    open: false,
    data: null,
  });

  const navigate = useNavigate();

  // FETCH SESSIONS
  const fetchSessions = async () => {
    try {
      const res = await axiosInstance.get(
        API_PATHS.SESSION.GET_ALL
      );

      if (Array.isArray(res.data.sessions)) {
        setSessions(res.data.sessions);
      } else if (res.data.session) {
        setSessions([res.data.session]);
      } else {
        setSessions([]);
      }
    } catch (err) {
      console.error("Error fetching sessions:", err);
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // DELETE SESSION
  const handleDeleteSession = async () => {
    try {
      const id = openDeleteAlert.data._id;

      await axiosInstance.delete(
        API_PATHS.SESSION.DELETE(id)
      );

      setOpenDeleteAlert({
        open: false,
        data: null,
      });

      fetchSessions();

    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] p-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* PREMIUM LOADING ANIMATION */}
          {loading && (
            <div
              role="status"
              className="col-span-full flex flex-col items-center justify-center min-h-[65vh] gap-5"
            >

              {/* ANIMATED SPINNER */}
              <div className="relative flex items-center justify-center">

                <div className="absolute w-24 h-24 bg-purple-500/20 rounded-full blur-2xl animate-pulse"></div>

                <div className="w-16 h-16 border-4 border-white/10 border-t-purple-500 border-r-pink-500 rounded-full animate-spin"></div>

              </div>

              {/* LOADING TEXT */}
              <h2 className="text-white text-2xl font-semibold tracking-wide">
                Loading Dashboard
              </h2>

              <p className="text-gray-400 text-sm animate-pulse">
                Fetching your interview sessions...
              </p>

              {/* ANIMATED DOTS */}
              <div className="flex gap-2 mt-1">

                <span className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-bounce"></span>

                <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce [animation-delay:150ms]"></span>

                <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:300ms]"></span>

              </div>
            </div>
          )}

          {/* NO SESSIONS */}
          {!loading && sessions.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center h-[70vh] text-center">

              <div className="bg-white/10 p-8 rounded-2xl shadow-xl border border-white/10 max-w-md">

                <h2 className="text-xl text-white">
                  No Sessions
                </h2>

                <button
                  onClick={() => setOpenCreateModal(true)}
                  className="mt-4 bg-purple-500 text-white px-6 py-2 rounded-full"
                >
                  + Create Session
                </button>

              </div>
            </div>
          )}

          {/* SESSION CARDS */}
          {!loading && sessions.map((s, i) => (
            <SummaryCard
              key={s._id}
              id={s._id}
              index={i}
              colors={CARD_BG[i % CARD_BG.length].bgcolor}
              role={s.role}
              experience={s.experience}
              topicsToFocus={s.topicsToFocus}
              questionsCount={s.questions?.length || 0}
              description={s.description}
              lastUpdated={moment(s.updatedAt).format(
                "Do MMM YYYY"
              )}

              onSelect={() => {
                localStorage.setItem("sessionId", s._id);
                navigate(`/interview-prep/${s._id}`);
              }}

              onDelete={() =>
                setOpenDeleteAlert({
                  open: true,
                  data: s,
                })
              }
            />
          ))}

        </div>

        {/* ADD NEW BUTTON */}
        <button
          className="h-12 flex items-center justify-center gap-3 bg-orange-500 text-white px-7 py-2.5 rounded-full fixed bottom-20 right-20"
          onClick={() => setOpenCreateModal(true)}
        >
          <LuPlus />
          Add New
        </button>

      </div>

      {/* CREATE SESSION MODAL */}
      <Modal
        isOpen={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        hideHeader
      >
        <CreateSessionForm
          onSuccess={() => {
            fetchSessions();
            setOpenCreateModal(false);
          }}
        />
      </Modal>

      {/* DELETE SESSION MODAL */}
      <Modal
        isOpen={openDeleteAlert.open}
        onClose={() =>
          setOpenDeleteAlert({
            open: false,
            data: null,
          })
        }
        hideHeader
      >

        <div className="p-6 text-center">

          <h2 className="text-gray-800 text-lg font-semibold mb-4">
            Delete this session?
          </h2>

          <div className="flex justify-center gap-4 mt-4">

            {/* CANCEL BUTTON */}
            <button
              onClick={() =>
                setOpenDeleteAlert({
                  open: false,
                  data: null,
                })
              }
              className="px-5 py-2 rounded-md bg-gray-500 text-white hover:scale-105 transition"
            >
              Cancel
            </button>

            {/* DELETE BUTTON */}
            <button
              onClick={handleDeleteSession}
              className="px-5 py-2 rounded-md bg-red-500 text-white hover:scale-105 transition"
            >
              Delete
            </button>

          </div>
        </div>

      </Modal>

    </DashboardLayout>
  );
};

export default Dashboard;
