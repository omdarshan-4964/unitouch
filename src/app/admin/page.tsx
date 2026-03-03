"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { UniTouchUser } from "@/types/user";
import { Trash2, ExternalLink, LogOut } from "lucide-react";

function FingerprintLogo() {
  return (
    <svg
      width={36}
      height={40}
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20 2C10 2 2 10 2 20V32C2 38 6 42 12 42" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C13 7 7 13 7 20V32C7 36 10 39 14 40" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 12C16 12 12 16 12 20V32C12 35 15 37 18 38" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 17C18 17 17 18.5 17 20V32C17 34 18.5 35 20 35" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 2C30 2 38 10 38 20V32C38 38 34 42 28 42" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C27 7 33 13 33 20V32C33 36 30 39 26 40" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 12C24 12 28 16 28 20V32C28 35 25 37 22 38" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const emptyForm = {
  username: "",
  full_name: "",
  job_title: "",
  company_name: "",
  phone: "",
  email: "",
  profile_image: "",
  instagram_link: "",
  linkedin_link: "",
  twitter_link: "",
  website_link: "",
  whatsapp_link: "",
  address: "",
  cta_button_text: "Save Contact",
  cta_button_link: "",
  theme_preference: "dark" as const,
};

const inputClass =
  "bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white w-full text-[14px] outline-none focus:border-white/30 transition-colors";
const labelClass = "block text-[#888] text-[13px] font-medium mb-1";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [users, setUsers] = useState<UniTouchUser[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function fetchUsers() {
    const { data } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setUsers(data as UniTouchUser[]);
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === "unitouch2024") {
      setAuthed(true);
      fetchUsers();
    } else {
      setPasswordError("Incorrect password. Try again.");
    }
  }

  function handleField(key: keyof typeof emptyForm, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus("idle");

    const payload: Record<string, string | null> = {};
    for (const [k, v] of Object.entries(form)) {
      payload[k] = v.trim() === "" ? null : v.trim();
    }
    // ensure required fields
    if (!payload.username || !payload.full_name) {
      setSubmitStatus("error");
      setSubmitMsg("Username and full name are required.");
      setSubmitting(false);
      return;
    }
    payload.username = payload.username!.toLowerCase().replace(/\s+/g, "");

    const { error } = await supabase.from("users").insert([payload]);
    if (error) {
      setSubmitStatus("error");
      setSubmitMsg(error.message);
    } else {
      setSubmitStatus("success");
      setSubmitMsg(`Profile live at /u/${payload.username}`);
      setForm(emptyForm);
      fetchUsers();
    }
    setSubmitting(false);
  }

  async function handleDelete(id: string, username: string) {
    if (!confirm(`Delete profile for @${username}? This cannot be undone.`)) return;
    await supabase.from("users").delete().eq("id", id);
    fetchUsers();
  }

  // ---- LOGIN SCREEN ----
  if (!authed) {
    return (
      <div
        className="min-h-screen bg-black flex items-center justify-center px-4"
        style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
      >
        <form
          onSubmit={handleLogin}
          className="bg-[#111] rounded-2xl p-8 w-full max-w-sm flex flex-col gap-6"
        >
          <div className="flex items-center gap-3">
            <FingerprintLogo />
            <span className="text-white text-[20px] font-bold">Admin Login</span>
          </div>
          <div>
            <label className={labelClass}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError("");
              }}
              className={inputClass}
              placeholder="Enter admin password"
              autoFocus
            />
            {passwordError && (
              <p className="text-red-400 text-[13px] mt-1">{passwordError}</p>
            )}
          </div>
          <button
            type="submit"
            className="bg-white text-black rounded-full px-8 py-3 text-[15px] font-semibold hover:bg-white/90 transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  // ---- DASHBOARD ----
  return (
    <div
      className="min-h-screen bg-black"
      style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
    >
      {/* Top bar */}
      <div className="bg-[#111] px-6 py-4 flex items-center justify-between border-b border-white/[0.07]">
        <div className="flex items-center gap-3">
          <FingerprintLogo />
          <span className="text-white text-[18px] font-bold">Admin Panel</span>
        </div>
        <button
          onClick={() => setAuthed(false)}
          className="flex items-center gap-2 text-[#888] text-[14px] hover:text-white transition-colors"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
        {/* CREATE FORM */}
        <div className="bg-[#111] rounded-2xl p-6">
          <h2 className="text-white text-[20px] font-bold mb-6">Create Profile</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Username *</label>
                <input
                  value={form.username}
                  onChange={(e) => handleField("username", e.target.value)}
                  className={inputClass}
                  placeholder="rohit"
                  required
                />
              </div>
              <div>
                <label className={labelClass}>Full Name *</label>
                <input
                  value={form.full_name}
                  onChange={(e) => handleField("full_name", e.target.value)}
                  className={inputClass}
                  placeholder="Rohit Sharma"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Job Title</label>
                <input
                  value={form.job_title}
                  onChange={(e) => handleField("job_title", e.target.value)}
                  className={inputClass}
                  placeholder="Sales Manager"
                />
              </div>
              <div>
                <label className={labelClass}>Company</label>
                <input
                  value={form.company_name}
                  onChange={(e) => handleField("company_name", e.target.value)}
                  className={inputClass}
                  placeholder="Unitouch India"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => handleField("phone", e.target.value)}
                  className={inputClass}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleField("email", e.target.value)}
                  className={inputClass}
                  placeholder="rohit@example.com"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Profile Image URL</label>
              <input
                value={form.profile_image}
                onChange={(e) => handleField("profile_image", e.target.value)}
                className={inputClass}
                placeholder="https://..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Instagram</label>
                <input
                  value={form.instagram_link}
                  onChange={(e) => handleField("instagram_link", e.target.value)}
                  className={inputClass}
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div>
                <label className={labelClass}>LinkedIn</label>
                <input
                  value={form.linkedin_link}
                  onChange={(e) => handleField("linkedin_link", e.target.value)}
                  className={inputClass}
                  placeholder="https://linkedin.com/in/..."
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Twitter / X</label>
                <input
                  value={form.twitter_link}
                  onChange={(e) => handleField("twitter_link", e.target.value)}
                  className={inputClass}
                  placeholder="https://x.com/..."
                />
              </div>
              <div>
                <label className={labelClass}>Website</label>
                <input
                  value={form.website_link}
                  onChange={(e) => handleField("website_link", e.target.value)}
                  className={inputClass}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>WhatsApp Link</label>
                <input
                  value={form.whatsapp_link}
                  onChange={(e) => handleField("whatsapp_link", e.target.value)}
                  className={inputClass}
                  placeholder="https://wa.me/91..."
                />
              </div>
              <div>
                <label className={labelClass}>Theme</label>
                <select
                  value={form.theme_preference}
                  onChange={(e) =>
                    handleField(
                      "theme_preference",
                      e.target.value as "dark" | "light"
                    )
                  }
                  className={inputClass}
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Address</label>
              <input
                value={form.address}
                onChange={(e) => handleField("address", e.target.value)}
                className={inputClass}
                placeholder="Mumbai, Maharashtra"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>CTA Button Text</label>
                <input
                  value={form.cta_button_text}
                  onChange={(e) => handleField("cta_button_text", e.target.value)}
                  className={inputClass}
                  placeholder="Save Contact"
                />
              </div>
              <div>
                <label className={labelClass}>CTA Button Link</label>
                <input
                  value={form.cta_button_link}
                  onChange={(e) => handleField("cta_button_link", e.target.value)}
                  className={inputClass}
                  placeholder="https://... (optional)"
                />
              </div>
            </div>

            {submitStatus === "success" && (
              <p className="text-green-400 text-[14px]">✓ {submitMsg}</p>
            )}
            {submitStatus === "error" && (
              <p className="text-red-400 text-[14px]">✗ {submitMsg}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="bg-white text-black rounded-full py-3 w-full text-[15px] font-semibold hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {submitting ? "Creating..." : "Create Profile"}
            </button>
          </form>
        </div>

        {/* USERS LIST */}
        <div className="bg-[#111] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white text-[20px] font-bold">Profiles</h2>
            <span className="text-[#666] text-[13px]">
              {users.length} active
            </span>
          </div>

          {users.length === 0 ? (
            <p className="text-[#555] text-[14px]">No profiles yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="bg-[#1a1a1a] rounded-xl px-4 py-3 flex items-center gap-3"
                >
                  {/* Avatar */}
                  {u.profile_image ? (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                      <Image
                        src={u.profile_image}
                        alt={u.full_name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#333] flex items-center justify-center shrink-0">
                      <span className="text-white text-[14px] font-bold">
                        {u.full_name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </span>
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-[14px] font-medium truncate">
                      {u.full_name}
                    </p>
                    <p className="text-[#666] text-[12px] truncate">
                      @{u.username}
                      {u.company_name ? ` · ${u.company_name}` : ""}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/u/${u.username}`}
                      target="_blank"
                      className="text-[#666] hover:text-white transition-colors"
                      title="View profile"
                    >
                      <ExternalLink size={16} />
                    </Link>
                    <button
                      onClick={() => handleDelete(u.id, u.username)}
                      className="text-[#666] hover:text-red-400 transition-colors"
                      title="Delete profile"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
