"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthRole } from "@/context/AuthRoleContext";
import { ParikshakAPI, BoardItem } from "@/lib/api";
import {
  Building2,
  X,
  CheckCircle2,
  Sparkles,
  School,
  Mail,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  Globe,
  Lock,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_BOARDS: BoardItem[] = [
  {
    id: "RGPV",
    name: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
    short_name: "RGPV",
    state: "Madhya Pradesh",
    logo_text: "State Technological University of MP",
    type: "State Technological University",
    website: "https://www.rgpv.ac.in"
  },
  {
    id: "CBSE",
    name: "Central Board of Secondary Education",
    short_name: "CBSE",
    state: "All India",
    logo_text: "National Board",
    type: "National School Board",
    website: "https://cbse.gov.in"
  },
  {
    id: "MPBSE",
    name: "Madhya Pradesh Board of Secondary Education",
    short_name: "MPBSE",
    state: "Madhya Pradesh",
    logo_text: "State Secondary Board",
    type: "State School Board",
    website: "https://mpbse.nic.in"
  }
];

interface RegisterBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "LOGIN" | "REGISTER";
  onSuccess?: (board: any) => void;
}

export default function RegisterBoardModal({
  isOpen,
  onClose,
  initialTab = "REGISTER",
  onSuccess,
}: RegisterBoardModalProps) {
  const router = useRouter();
  const { setRole } = useAuthRole();
  const [activeTab, setActiveTab] = useState<"LOGIN" | "REGISTER">(initialTab);
  const [boards, setBoards] = useState<BoardItem[]>(DEFAULT_BOARDS);

  // Login Form State
  const [loginBoardId, setLoginBoardId] = useState("RGPV");
  const [loginControllerName, setLoginControllerName] = useState("Controller of Examinations (RGPV Bhopal)");
  const [loginEmail, setLoginEmail] = useState("controller@rgpv.ac.in");

  // Registration Form State
  const [boardName, setBoardName] = useState("");
  const [shortName, setShortName] = useState("");
  const [boardType, setBoardType] = useState("State Technological University");
  const [stateRegion, setStateRegion] = useState("Madhya Pradesh");
  const [controllerName, setControllerName] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [annualVolume, setAnnualVolume] = useState("500,000 - 1,000,000 Scripts/Year");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    ParikshakAPI.listBoards()
      .then((res) => {
        if (res.boards && res.boards.length > 0) {
          setBoards(res.boards);
        }
      })
      .catch(() => {});
  }, []);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const targetBoard = boards.find(b => b.id.toUpperCase() === loginBoardId.toUpperCase()) || boards[0];

    setTimeout(() => {
      setRole("BOARD_ADMIN", {
        boardId: targetBoard.id,
        boardName: targetBoard.name,
        userName: loginControllerName.trim() || `Controller of Examinations (${targetBoard.short_name || targetBoard.id})`,
      });

      setSuccessMsg(`✓ Access verified for ${targetBoard.name}! Opening Board Controller Desk...`);
      setTimeout(() => {
        setIsSubmitting(false);
        if (onSuccess) onSuccess(targetBoard);
        onClose();
        router.push("/board-admin");
      }, 700);
    }, 400);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!boardName.trim()) {
      setErrorMsg("Board or University name is required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const generatedId = (shortName.trim() || boardName.split(" ")[0]).toUpperCase().replace(/[^A-Z0-9]/g, "");
      const res = await ParikshakAPI.registerBoard({
        id: generatedId,
        name: boardName.trim(),
        short_name: shortName.trim() || generatedId,
        state: stateRegion,
        type: boardType,
        logo_text: `${boardName.trim()} Examination Division`,
        website: `https://${generatedId.toLowerCase()}.ac.in`,
      });

      setRole("BOARD_ADMIN", {
        boardId: res.board.id,
        boardName: res.board.name,
        userName: controllerName.trim() || `Controller of Examinations (${res.board.short_name || res.board.id})`,
      });

      setSuccessMsg(res.message || `✓ Board "${boardName}" registered successfully! Redirecting to dashboard...`);
      setTimeout(() => {
        setIsSubmitting(false);
        if (onSuccess) onSuccess(res.board);
        onClose();
        router.push("/board-admin");
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to register board. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
      <div className="ruled-paper border-2 border-stone-800 rounded-2xl shadow-[10px_10px_0px_0px_rgba(28,25,23,0.9)] max-w-xl w-full overflow-hidden flex flex-col max-h-[92vh] relative">
        {/* Washi Tape Strips on Top Corners */}
        <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 w-28 h-6 rotate-[-3deg] z-20 pointer-events-none" />
        <div className="washi-tape washi-tape-blue absolute -top-3 right-12 w-24 h-6 rotate-[2deg] z-20 pointer-events-none" />

        {/* Header */}
        <div className="p-5 md:p-6 border-b-2 border-stone-800 bg-[#fefae0]/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-300 border-2 border-stone-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(28,25,23,0.8)]">
              <Building2 className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-purple-900 bg-purple-200/80 px-2 py-0.5 rounded border border-purple-400">
                  BOARD GATEWAY
                </span>
                <span className="text-xs font-handwriting text-stone-600 text-base">Educational Board Administration</span>
              </div>
              <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">
                {activeTab === "LOGIN" ? "Board / University Login" : "Register Board / University"}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-800 text-stone-700 hover:text-stone-900 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center border-b-2 border-stone-800 bg-stone-100/90 px-6 pt-3 gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab("LOGIN");
              setErrorMsg(null);
            }}
            className={cn(
              "px-4 py-2 text-xs font-black rounded-t-xl transition border-t-2 border-x-2 border-stone-800 flex items-center gap-1.5 cursor-pointer -mb-[2px]",
              activeTab === "LOGIN"
                ? "bg-white text-purple-950 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] z-10"
                : "bg-stone-200 text-stone-600 hover:bg-stone-300 border-b-2 border-b-stone-800"
            )}
          >
            <Building2 className="w-3.5 h-3.5 text-purple-700" />
            <span>Board Login</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("REGISTER");
              setErrorMsg(null);
            }}
            className={cn(
              "px-4 py-2 text-xs font-black rounded-t-xl transition border-t-2 border-x-2 border-stone-800 flex items-center gap-1.5 cursor-pointer -mb-[2px]",
              activeTab === "REGISTER"
                ? "bg-white text-purple-950 shadow-[2px_-2px_0px_0px_rgba(28,25,23,0.8)] z-10"
                : "bg-stone-200 text-stone-600 hover:bg-stone-300 border-b-2 border-b-stone-800"
            )}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Register New Board / University</span>
          </button>
        </div>

        {/* Notifications */}
        <div className="px-6 pt-4">
          {successMsg && (
            <div className="p-3 bg-emerald-100/90 border-2 border-emerald-800 rounded-xl text-xs font-bold text-emerald-950 flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-rose-100/90 border-2 border-rose-800 rounded-xl text-xs font-bold text-rose-950 animate-fade-in">
              {errorMsg}
            </div>
          )}
        </div>

        {/* ── TAB 1: BOARD LOGIN ── */}
        {activeTab === "LOGIN" && (
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                Select Educational Board / University *
              </label>
              <select
                value={loginBoardId}
                onChange={(e) => {
                  setLoginBoardId(e.target.value);
                  const sel = boards.find(b => b.id === e.target.value);
                  if (sel) {
                    setLoginControllerName(`Controller of Examinations (${sel.short_name || sel.id})`);
                    setLoginEmail(`controller@${sel.id.toLowerCase()}.ac.in`);
                  }
                }}
                className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-purple-300 outline-none text-stone-900"
              >
                {boards.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.short_name || b.id} — {b.name} ({b.state})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Controller of Examinations / Admin Name
                </label>
                <input
                  type="text"
                  required
                  value={loginControllerName}
                  onChange={(e) => setLoginControllerName(e.target.value)}
                  placeholder="e.g. Controller of Examinations (RGPV Bhopal)"
                  className="w-full text-xs font-bold p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-purple-300 outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Official Institutional Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="controller@rgpv.ac.in"
                  className="w-full text-xs font-medium p-2.5 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-purple-300 outline-none text-stone-900"
                />
              </div>
            </div>

            <div className="p-3 bg-purple-50/80 rounded-xl border-2 border-purple-900/40 text-xs text-purple-950 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Board Controller Authority Access:</span>
                Access live course evaluation progress, teacher appointments, moderation holds, and consolidated result publishing for all enrolled students.
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t-2 border-stone-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab("REGISTER")}
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                Register a new University / Board instead &rarr;
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? "Authenticating..." : "Login to Board Dashboard"}</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </form>
        )}

        {/* ── TAB 2: REGISTER NEW BOARD ── */}
        {activeTab === "REGISTER" && (
          <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                Board / University Full Official Name *
              </label>
              <input
                type="text"
                required
                value={boardName}
                onChange={(e) => setBoardName(e.target.value)}
                placeholder="e.g. Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)"
                className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Acronym / Short Code
                </label>
                <input
                  type="text"
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  placeholder="e.g. RGPV / AKTU / VTU"
                  className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none uppercase text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Institution Type
                </label>
                <select
                  value={boardType}
                  onChange={(e) => setBoardType(e.target.value)}
                  className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
                >
                  <option value="State Technological University">State Technical University</option>
                  <option value="National School Board">National School Board (e.g. CBSE/ICSE)</option>
                  <option value="State School Board">State Secondary Board (e.g. MPBSE/UPMSP)</option>
                  <option value="Central University">Central University</option>
                  <option value="Deemed / Autonomous Institution">Deemed / Autonomous Institution</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  State / Jurisdiction
                </label>
                <input
                  type="text"
                  value={stateRegion}
                  onChange={(e) => setStateRegion(e.target.value)}
                  placeholder="e.g. Madhya Pradesh, Delhi, Uttar Pradesh"
                  className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Estimated Annual Script Volume
                </label>
                <select
                  value={annualVolume}
                  onChange={(e) => setAnnualVolume(e.target.value)}
                  className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
                >
                  <option value="50,000 - 200,000 Scripts">50,000 - 200,000 Scripts / Year</option>
                  <option value="200,000 - 1,000,000 Scripts">200,000 - 1,000,000 Scripts / Year</option>
                  <option value="1,000,000+ Scripts">1,000,000+ Scripts (State/National Scale)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Controller of Examinations Name
                </label>
                <input
                  type="text"
                  value={controllerName}
                  onChange={(e) => setControllerName(e.target.value)}
                  placeholder="e.g. Dr. Mohan Sen"
                  className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-800 uppercase block mb-1">
                  Official Institutional Email
                </label>
                <input
                  type="email"
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  placeholder="coe@rgpv.ac.in"
                  className="w-full text-xs font-bold p-3 bg-white border-2 border-stone-800 rounded-lg focus:ring-2 focus:ring-amber-300 outline-none text-stone-900"
                />
              </div>
            </div>

            {/* Footer actions */}
            <div className="pt-3 border-t-2 border-stone-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab("LOGIN")}
                className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
              >
                Already registered? Switch to Board Login &rarr;
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 text-xs font-bold text-stone-600 hover:text-stone-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-extrabold text-xs rounded-xl border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(28,25,23,0.9)] hover:translate-x-0.5 hover:translate-y-0.5 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? "Onboarding Board..." : "Register & Open Dashboard"}</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
