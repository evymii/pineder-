import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../design/system/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../design/system/avatar";
import { Badge } from "../../design/system/badge";
import { Input } from "../../design/system/input";
import { Label } from "../../design/system/label";
import {
  User,
  Settings,
  Lock,
  LogOut,
  Edit,
  X,
  ChevronRight,
  GraduationCap,
  Briefcase,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { SignOutButton } from "@clerk/nextjs";
import { useTheme } from "../../core/contexts/ThemeContext";
import { Switch } from "../../design/system/switch";

interface UserSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    name: string;
    email: string;
    role: "student" | "mentor" | "admin";
    avatar?: string;
    initials: string;
  };
}

const UserSidebar: React.FC<UserSidebarProps> = ({ isOpen, onClose, user }) => {
  const router = useRouter();
  const { colors, isDarkMode } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [preferences, setPreferences] = useState({
    theme: "system",
    compactMode: false,
    showAnimations: true,
    autoSave: true,
    showTutorials: false,
    fontSize: "medium",
    layoutDensity: "comfortable",
    sidebarCollapsed: false,
    showStatusBar: true,
    enableSounds: false,
  });

  const handleEditProfile = () => {
    console.log("Edit profile clicked, user role:", user.role);
    console.log("User object:", user);

    // Route to appropriate profile page based on user role
    if (user.role === "mentor") {
      console.log("Redirecting to mentor profile");
      router.push("/profile/mentor");
    } else if (user.role === "student") {
      console.log("Redirecting to student profile");
      router.push("/profile/student");
    } else {
      console.log("Unknown role, defaulting to student profile");
      router.push("/profile/student");
    }
    onClose(); // Close sidebar after navigation
  };

  const handleSignOut = () => {
    // Close sidebar before sign out
    onClose();
  };

  const changePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords don't match!");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      alert("New password must be at least 8 characters long!");
      return;
    }

    setPasswordData({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setShowPassword(false);
    alert("Password changed successfully!");
  };

  const resetPasswordForm = () => {
    setPasswordData({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setShowPassword(false);
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "student":
        return (
          <GraduationCap
            className="w-4 h-4"
            style={{ color: colors.text.secondary }}
          />
        );
      case "mentor":
        return (
          <Briefcase
            className="w-4 h-4"
            style={{ color: colors.text.secondary }}
          />
        );
      default:
        return (
          <User className="w-4 h-4" style={{ color: colors.text.secondary }} />
        );
    }
  };

  const getRoleLabel = () => {
    switch (user.role) {
      case "student":
        return "Student";
      case "mentor":
        return "Mentor";
      case "admin":
        return "Admin";
      default:
        return "User";
    }
  };

  const getRoleBadgeStyle = (role: string) => {
    const baseStyle = "px-3 py-1 text-xs font-medium rounded-full";
    switch (role) {
      case "student":
        return `${baseStyle} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case "mentor":
        return `${baseStyle} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      default:
        return `${baseStyle} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200`;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-full shadow-xl w-80"
            style={{
              backgroundColor: colors.background.primary,
              borderLeft: `1px solid ${colors.border.primary}`,
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-6 border-b"
              style={{ borderColor: colors.border.primary }}
            >
              <h2
                className="text-xl font-semibold"
                style={{ color: colors.text.primary }}
              >
                User Menu
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="hover:bg-accent"
                style={{
                  color: colors.text.primary,
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.background.secondary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* User Info */}
            <div
              className="p-6 border-b"
              style={{ borderColor: colors.border.primary }}
            >
              <div className="flex items-center mb-4 space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-2xl font-bold text-white bg-gradient-to-r from-blue-500 to-purple-600">
                    {user.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3
                    className="text-lg font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    {user.name}
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    {user.email}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {getRoleIcon(user.role)}
                    <Badge
                      variant="secondary"
                      className={getRoleBadgeStyle(user.role)}
                    >
                      {getRoleLabel()}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-6 space-y-2">
              {/* Dashboard */}
              <Button
                variant="ghost"
                className="justify-start w-full h-12 text-left"
                onClick={() => {
                  if (user.role === "mentor") {
                    router.push("/mentor/dashboard");
                  } else {
                    router.push("/user/dashboard");
                  }
                  onClose();
                }}
                style={{
                  color: colors.text.primary,
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.background.secondary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <GraduationCap className="w-5 h-5 mr-3 text-green-600" />
                <span>Dashboard</span>
                <ChevronRight
                  className="w-4 h-4 ml-auto"
                  style={{ color: colors.text.secondary }}
                />
              </Button>

              {/* Edit Profile */}
              <Button
                variant="ghost"
                className="justify-start w-full h-12 text-left"
                onClick={handleEditProfile}
                style={{
                  color: colors.text.primary,
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.background.secondary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <Edit className="w-5 h-5 mr-3 text-blue-600" />
                <span>Edit Profile</span>
                <ChevronRight
                  className="w-4 h-4 ml-auto"
                  style={{ color: colors.text.secondary }}
                />
              </Button>

              {/* Account Settings */}
              <Button
                variant="ghost"
                className="justify-start w-full h-12 text-left"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.background.secondary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <Settings
                  className="w-5 h-5 mr-3"
                  style={{ color: colors.text.secondary }}
                />
                <span>Account Settings</span>
                <ChevronRight
                  className={`w-4 h-4 ml-auto transition-transform ${
                    isMenuOpen ? "rotate-90" : ""
                  }`}
                  style={{ color: colors.text.secondary }}
                />
              </Button>

              {/* Account Settings Submenu */}
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-6 space-y-1"
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      className="justify-start w-full h-10 text-sm text-left"
                      onClick={() => {
                        if (user.role === "mentor") {
                          router.push("/profile/mentor");
                        } else {
                          router.push("/profile/student");
                        }
                        onClose();
                      }}
                      style={{ color: colors.text.primary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.background.secondary;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <User
                        className="w-4 h-4 mr-3"
                        style={{ color: colors.text.secondary }}
                      />
                      <span>Profile Settings</span>
                    </Button>
                    {/* Password Change Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="justify-start w-full h-10 text-sm text-left"
                      onClick={() => setShowPassword(true)}
                      style={{ color: colors.text.primary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.background.secondary;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <Lock
                        className="w-4 h-4 mr-3"
                        style={{ color: colors.text.secondary }}
                      />
                      <span>Change Password</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="justify-start w-full h-10 text-sm text-left"
                      onClick={() => setShowPreferences(true)}
                      style={{ color: colors.text.primary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.background.secondary;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <Settings
                        className="w-4 h-4 mr-3"
                        style={{ color: colors.text.secondary }}
                      />
                      <span>Preferences</span>
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sign Out */}
              <SignOutButton>
                <Button
                  variant="ghost"
                  className="justify-start w-full h-12 text-left"
                  onClick={handleSignOut}
                  style={{
                    color: "#dc2626",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.background.secondary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  <span>Sign Out</span>
                </Button>
              </SignOutButton>
            </div>

            {/* Footer */}
            <div
              className="absolute bottom-0 left-0 right-0 p-6 border-t"
              style={{
                borderColor: colors.border.primary,
                backgroundColor: colors.background.secondary,
              }}
            >
              <div className="text-center">
                <p className="text-xs" style={{ color: colors.text.secondary }}>
                  Pineder Platform v1.0
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Password Change Dialog */}
      <AnimatePresence>
        {showPassword && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setShowPassword(false)}
          >
            {/* Enhanced Background with Floating Elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute rounded-full -top-40 -right-40 w-80 h-80 blur-3xl animate-pulse"
                style={{
                  background: `linear-gradient(to bottom right, ${colors.accent.primary}20, ${colors.accent.secondary}20)`,
                }}
              ></div>
              <div
                className="absolute rounded-full -bottom-40 -left-40 w-80 h-80 blur-3xl animate-pulse"
                style={{
                  background: `linear-gradient(to top right, ${colors.accent.success}20, ${colors.accent.info}20)`,
                  animationDelay: "1s",
                }}
              ></div>
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 w-96 h-96 blur-3xl animate-pulse"
                style={{
                  background: `linear-gradient(to right, ${colors.accent.primary}10, ${colors.accent.secondary}10)`,
                  animationDelay: "2s",
                }}
              ></div>

              {/* Floating particles */}
              <div
                className="absolute w-4 h-4 rounded-full top-20 left-20 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.primary}30`,
                  animationDelay: "0.5s",
                }}
              ></div>
              <div
                className="absolute w-3 h-3 rounded-full top-40 right-32 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.secondary}40`,
                  animationDelay: "1.5s",
                }}
              ></div>
              <div
                className="absolute w-5 h-5 rounded-full bottom-32 left-32 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.primary}30`,
                  animationDelay: "0.8s",
                }}
              ></div>
              <div
                className="absolute w-2 h-2 rounded-full bottom-20 right-20 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.success}50`,
                  animationDelay: "2.2s",
                }}
              ></div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20, rotateX: -15 }}
              animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20, rotateX: -15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md overflow-hidden transition-all duration-200 border shadow-2xl rounded-3xl backdrop-blur-xl perspective-1000"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: colors.background.modal,
                borderColor: colors.border.primary,
                boxShadow:
                  "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
              }}
            >
              {/* Enhanced Header with Green Gradient */}
              <div
                className="relative p-6 border-b"
                style={{
                  background: `linear-gradient(to right, ${colors.background.secondary}, ${colors.background.tertiary})`,
                  borderColor: colors.border.primary,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: `${colors.accent.success}05` }}
                ></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <h3
                      className="text-xl font-bold"
                      style={{ color: colors.accent.success }}
                    >
                      Change Password
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(false)}
                    className="w-10 h-10 p-0 transition-all duration-200 rounded-full hover:scale-110"
                    style={{
                      backgroundColor: "transparent",
                      color: colors.text.primary,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        colors.background.secondary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Enhanced Content */}
              <div className="p-6 space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-3"
                >
                  <Label
                    htmlFor="oldPassword"
                    className="flex items-center space-x-2 text-sm font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    <span>Current Password</span>
                  </Label>
                  <div className="relative group">
                    <Input
                      id="oldPassword"
                      type={showOldPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      value={passwordData.oldPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          oldPassword: e.target.value,
                        })
                      }
                      className="h-12 transition-all duration-200 border-2 rounded-xl backdrop-blur-sm"
                      style={{
                        borderColor: colors.border.primary,
                        backgroundColor: colors.background.card,
                        color: colors.text.primary,
                      }}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowOldPassword(!showOldPassword)}
                      className="absolute w-8 h-8 transition-all duration-200 transform -translate-y-1/2 rounded-lg right-2 top-1/2"
                      style={{
                        backgroundColor: "transparent",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.background.secondary;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {showOldPassword ? (
                        <EyeOff className="w-4 h-4 text-green-600" />
                      ) : (
                        <Eye className="w-4 h-4 text-green-600" />
                      )}
                    </Button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <Label
                    htmlFor="newPassword"
                    className="flex items-center space-x-2 text-sm font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    <span>New Password</span>
                  </Label>
                  <div className="relative group">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={passwordData.newPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          newPassword: e.target.value,
                        })
                      }
                      className="h-12 transition-all duration-200 border-2 rounded-xl backdrop-blur-sm"
                      style={{
                        borderColor: colors.border.primary,
                        backgroundColor: colors.background.card,
                        color: colors.text.primary,
                      }}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute w-8 h-8 transition-all duration-200 transform -translate-y-1/2 rounded-lg right-2 top-1/2"
                      style={{
                        backgroundColor: "transparent",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.background.secondary;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-4 h-4 text-green-600" />
                      ) : (
                        <Eye className="w-4 h-4 text-green-600" />
                      )}
                    </Button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-3"
                >
                  <Label
                    htmlFor="confirmPassword"
                    className="flex items-center space-x-2 text-sm font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    <span>Confirm New Password</span>
                  </Label>
                  <div className="relative group">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      value={passwordData.confirmPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="h-12 transition-all duration-200 border-2 rounded-xl backdrop-blur-sm"
                      style={{
                        borderColor: colors.border.primary,
                        backgroundColor: colors.background.card,
                        color: colors.text.primary,
                      }}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute w-8 h-8 transition-all duration-200 transform -translate-y-1/2 rounded-lg right-2 top-1/2"
                      style={{
                        backgroundColor: "transparent",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.background.secondary;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4 text-green-600" />
                      ) : (
                        <Eye className="w-4 h-4 text-green-600" />
                      )}
                    </Button>
                  </div>
                </motion.div>
              </div>

              {/* Enhanced Actions */}
              <div
                className="p-6 border-t rounded-b-3xl"
                style={{
                  borderColor: colors.border.primary,
                  backgroundColor: colors.background.secondary,
                }}
              >
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowPassword(false)}
                    className="flex-1 h-12 font-medium transition-all duration-200 border-2 rounded-xl"
                    style={{
                      borderColor: colors.border.primary,
                      color: colors.text.primary,
                      backgroundColor: "transparent",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        colors.background.secondary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={changePassword}
                    className="flex-1 h-12 font-medium text-white transition-all duration-200 transform shadow-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-xl hover:shadow-xl hover:scale-105 active:scale-95"
                  >
                    Update Password
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preferences Dialog */}
      <AnimatePresence>
        {showPreferences && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setShowPreferences(false)}
          >
            {/* Enhanced Background with Floating Elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute rounded-full -top-40 -right-40 w-80 h-80 blur-3xl animate-pulse"
                style={{
                  background: `linear-gradient(to bottom right, ${colors.accent.primary}20, ${colors.accent.secondary}20)`,
                }}
              ></div>
              <div
                className="absolute rounded-full -bottom-40 -left-40 w-80 h-80 blur-3xl animate-pulse"
                style={{
                  background: `linear-gradient(to top right, ${colors.accent.success}20, ${colors.accent.info}20)`,
                  animationDelay: "1s",
                }}
              ></div>
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 w-96 h-96 blur-3xl animate-pulse"
                style={{
                  background: `linear-gradient(to right, ${colors.accent.primary}10, ${colors.accent.secondary}10)`,
                  animationDelay: "2s",
                }}
              ></div>

              {/* Floating particles */}
              <div
                className="absolute w-4 h-4 rounded-full top-20 left-20 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.primary}30`,
                  animationDelay: "0.5s",
                }}
              ></div>
              <div
                className="absolute w-3 h-3 rounded-full top-40 right-32 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.secondary}40`,
                  animationDelay: "1.5s",
                }}
              ></div>
              <div
                className="absolute w-5 h-5 rounded-full bottom-32 left-32 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.primary}30`,
                  animationDelay: "0.8s",
                }}
              ></div>
              <div
                className="absolute w-2 h-2 rounded-full bottom-20 right-20 animate-bounce"
                style={{
                  backgroundColor: `${colors.accent.success}50`,
                  animationDelay: "2.2s",
                }}
              ></div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20, rotateX: -15 }}
              animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20, rotateX: -15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md overflow-hidden transition-all duration-200 border shadow-2xl rounded-3xl backdrop-blur-xl perspective-1000"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: colors.background.modal,
                borderColor: colors.border.primary,
                boxShadow:
                  "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
              }}
            >
              {/* Enhanced Header with Blue Gradient */}
              <div
                className="relative p-6 border-b"
                style={{
                  background: `linear-gradient(to right, ${colors.background.secondary}, ${colors.background.tertiary})`,
                  borderColor: colors.border.primary,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: `${colors.accent.primary}05` }}
                ></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    <h3
                      className="text-xl font-bold"
                      style={{ color: colors.accent.primary }}
                    >
                      Preferences
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPreferences(false)}
                    className="w-10 h-10 p-0 transition-all duration-200 rounded-full hover:scale-110"
                    style={{
                      backgroundColor: "transparent",
                      color: colors.text.primary,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        colors.background.secondary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Enhanced Content */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-96">
                {/* Theme Selection */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-3"
                >
                  <Label
                    className="flex items-center space-x-2 text-sm font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    <span>Theme</span>
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    {["light", "dark", "system"].map((theme) => (
                      <button
                        key={theme}
                        onClick={() =>
                          setPreferences((prev) => ({ ...prev, theme }))
                        }
                        className={`p-3 rounded-lg border-2 transition-all ${
                          preferences.theme === theme
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                            : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                        }`}
                        style={{
                          backgroundColor:
                            preferences.theme === theme
                              ? colors.background.secondary
                              : "transparent",
                          borderColor:
                            preferences.theme === theme
                              ? colors.accent.primary
                              : colors.border.primary,
                        }}
                      >
                        {theme === "light" && (
                          <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-600" />
                        )}
                        {theme === "dark" && (
                          <Moon className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                        )}
                        {theme === "system" && (
                          <Monitor className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                        )}
                        <span
                          className="text-xs font-medium capitalize"
                          style={{ color: colors.text.primary }}
                        >
                          {theme}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Font Size */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <Label
                    className="flex items-center space-x-2 text-sm font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    <span>Font Size</span>
                  </Label>
                  <select
                    value={preferences.fontSize}
                    onChange={(e) =>
                      setPreferences((prev) => ({
                        ...prev,
                        fontSize: e.target.value,
                      }))
                    }
                    className="w-full p-3 transition-all duration-200 border-2 rounded-xl"
                    style={{
                      borderColor: colors.border.primary,
                      backgroundColor: colors.background.input,
                      color: colors.text.primary,
                    }}
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                    <option value="extra-large">Extra Large</option>
                  </select>
                </motion.div>

                {/* Toggle Options */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
                  {[
                    {
                      key: "showAnimations",
                      label: "Show Animations",
                      description: "Enable smooth transitions",
                    },
                    {
                      key: "autoSave",
                      label: "Auto Save",
                      description: "Automatically save changes",
                    },
                    {
                      key: "showTutorials",
                      label: "Show Tutorials",
                      description: "Display helpful tips",
                    },
                    {
                      key: "enableSounds",
                      label: "Enable Sounds",
                      description: "Play notification sounds",
                    },
                  ].map(({ key, label, description }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <Label
                          className="text-sm font-medium"
                          style={{ color: colors.text.primary }}
                        >
                          {label}
                        </Label>
                        <p
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          {description}
                        </p>
                      </div>
                      <Switch
                        checked={
                          preferences[
                            key as keyof typeof preferences
                          ] as boolean
                        }
                        onCheckedChange={(checked) =>
                          setPreferences((prev) => ({
                            ...prev,
                            [key]: checked,
                          }))
                        }
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Enhanced Actions */}
              <div
                className="p-6 border-t rounded-b-3xl"
                style={{
                  borderColor: colors.border.primary,
                  backgroundColor: colors.background.secondary,
                }}
              >
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowPreferences(false)}
                    className="flex-1 h-12 font-medium transition-all duration-200 border-2 rounded-xl"
                    style={{
                      borderColor: colors.border.primary,
                      color: colors.text.primary,
                      backgroundColor: "transparent",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        colors.background.secondary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      // Handle preferences save logic here
                      setShowPreferences(false);
                    }}
                    className="flex-1 h-12 font-medium text-white transition-all duration-200 transform shadow-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl hover:shadow-xl hover:scale-105 active:scale-95"
                  >
                    Save Preferences
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};

export default UserSidebar;
