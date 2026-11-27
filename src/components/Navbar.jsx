import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import Logo from "./Logo";
import { INSTITUTION } from "../config/institution";

export default function Navbar({ activePage = "" }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isActive = (path) => location.pathname === path || activePage === path;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-all shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Logo size="md" />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          <Link
            to="/"
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
              isActive("/")
                ? "bg-cyan-50 text-cyan-700 shadow-xs border border-cyan-200"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Marketplace
          </Link>

          {isAuthenticated && (
            <>
              <Link
                to="/requests"
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive("/requests")
                    ? "bg-cyan-50 text-cyan-700 shadow-xs border border-cyan-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Requests
              </Link>

              <Link
                to="/chats"
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive("/chats")
                    ? "bg-cyan-50 text-cyan-700 shadow-xs border border-cyan-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Chats
              </Link>

              <Link
                to="/my-listings"
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive("/my-listings")
                    ? "bg-cyan-50 text-cyan-700 shadow-xs border border-cyan-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                My Listings
              </Link>

              <Link
                to="/wishlist"
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive("/wishlist")
                    ? "bg-cyan-50 text-cyan-700 shadow-xs border border-cyan-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
                title="Wishlist"
              >
                ❤️ Saved
              </Link>
            </>
          )}
        </nav>

        {/* Right Action Icons & Auth */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {isAuthenticated ? (
            <>
              {/* Admin Panel Badge */}
              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-slate-900 px-3 py-1.5 text-xs font-bold text-cyan-400 shadow-xs hover:bg-slate-800 transition"
                  title="Admin Dashboard"
                >
                  <span className="text-cyan-400">⚡</span>
                  <span className="hidden sm:inline">Admin Panel</span>
                </Link>
              )}

              {/* Notification Bell */}
              <Link
                to="/notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 hover:border-cyan-200"
                title="Notifications"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cyan-600 px-1 text-[11px] font-bold text-white shadow-xs animate-pulse">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </Link>

              {/* Post Listing Primary Button */}
              <Link
                to="/create-listing"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-cyan-500/20 hover:from-cyan-500 hover:to-blue-500 transition"
              >
                <span>+</span>
                <span>Post Item</span>
              </Link>

              {/* User Avatar Menu Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 p-1 hover:border-cyan-300 transition"
                >
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name || "User"}
                      className="h-8 w-8 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 font-bold text-xs text-white">
                      {user?.name ? user.name.slice(0, 2).toUpperCase() : "U"}
                    </div>
                  )}
                  <span className="hidden xl:inline text-xs font-semibold text-slate-700 max-w-[100px] truncate">
                    {user?.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-100"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                      <span className="mt-1.5 inline-block rounded-md bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-cyan-700">
                        {user?.department || INSTITUTION.acronym + " Student"}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <span>👤</span> Profile & Account
                      </Link>
                      <Link
                        to="/my-listings"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <span>📦</span> My Listings
                      </Link>
                      <Link
                        to="/requests"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <span>🤝</span> Purchase Requests
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <span>❤️</span> Saved Wishlist
                      </Link>
                    </div>

                    <div className="border-t border-slate-100 pt-1">
                      <button
                        type="button"
                        onClick={logout}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 text-left"
                      >
                        <span>🚪</span> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-sm font-bold text-white shadow-xs hover:from-cyan-500 hover:to-blue-500 transition"
              >
                Join Free
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-800"
          >
            Marketplace
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/create-listing"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold text-cyan-600"
              >
                + Post a Listing
              </Link>
              <Link
                to="/requests"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-slate-800"
              >
                Purchase Requests
              </Link>
              <Link
                to="/chats"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-slate-800"
              >
                Chats
              </Link>
              <Link
                to="/my-listings"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-slate-800"
              >
                My Listings
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-slate-800"
              >
                Saved Wishlist
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-slate-800"
              >
                Profile & Settings
              </Link>
              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-bold text-cyan-500"
                >
                  ⚡ Admin Panel
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="block text-sm font-semibold text-red-600 pt-2"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center rounded-xl border border-slate-300 py-2 text-sm font-semibold text-slate-800"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center rounded-xl bg-cyan-600 py-2 text-sm font-bold text-white"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
