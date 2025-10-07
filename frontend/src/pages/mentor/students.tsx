import React, { useState } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import {
  Users,
  Monitor,
  GraduationCap,
  Palette,
  Code,
  Search,
  Filter,
  MapPin,
  Clock,
  Star,
  BookOpen,
  Target,
} from "lucide-react";
import { Layout } from "../../components/layout/Layout";
import { useTheme } from "../../core/contexts/ThemeContext";
import { Button } from "../../design/system/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../design/system/card";
import { Badge } from "../../design/system/badge";
import { Input } from "../../design/system/input";

interface Student {
  id: number;
  name: string;
  email: string;
  avatar: string;
  location: string;
  timezone: string;
  category: "UI/UX Design" | "Software Engineering" | "Full-Stack Development";
  level: "beginner" | "intermediate" | "advanced";
  skills: string[];
  goals: string[];
  availability: string[];
  rating: number;
  sessionsCompleted: number;
  lastActive: string;
  bio: string;
}

const MentorStudentsPage: React.FC = () => {
  const { colors, isDarkMode } = useTheme();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<string>("name");

  // Sample student data
  const students: Student[] = [
    {
      id: 1,
      name: "Emily Johnson",
      email: "emily.johnson@email.com",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      location: "New York, USA",
      timezone: "America/New_York",
      category: "UI/UX Design",
      level: "intermediate",
      skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      goals: [
        "Master advanced prototyping",
        "Learn user testing",
        "Build portfolio",
      ],
      availability: ["Weekdays 2-6 PM", "Weekends 10 AM-2 PM"],
      rating: 4.8,
      sessionsCompleted: 12,
      lastActive: "2 hours ago",
      bio: "Passionate UI/UX designer with 2 years of experience. Love creating intuitive and beautiful user experiences.",
    },
    {
      id: 2,
      name: "David Chen",
      email: "david.chen@email.com",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      location: "San Francisco, USA",
      timezone: "America/Los_Angeles",
      category: "Software Engineering",
      level: "advanced",
      skills: ["React", "TypeScript", "Node.js", "Python", "AWS"],
      goals: [
        "System design",
        "Performance optimization",
        "Architecture patterns",
      ],
      availability: ["Weekdays 6-9 PM", "Weekends flexible"],
      rating: 4.9,
      sessionsCompleted: 25,
      lastActive: "1 hour ago",
      bio: "Full-stack developer with 5+ years experience. Passionate about clean code and scalable architecture.",
    },
    {
      id: 3,
      name: "Sarah Williams",
      email: "sarah.williams@email.com",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      location: "London, UK",
      timezone: "Europe/London",
      category: "UI/UX Design",
      level: "beginner",
      skills: ["Sketch", "Basic HTML/CSS", "Design Principles"],
      goals: [
        "Learn Figma",
        "Understand user psychology",
        "Create first portfolio",
      ],
      availability: ["Weekdays 7-9 PM", "Weekends 11 AM-4 PM"],
      rating: 4.6,
      sessionsCompleted: 5,
      lastActive: "3 hours ago",
      bio: "Creative designer transitioning from graphic design to UX. Excited to learn user-centered design approaches.",
    },
    {
      id: 4,
      name: "Alex Rodriguez",
      email: "alex.rodriguez@email.com",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      location: "Toronto, Canada",
      timezone: "America/Toronto",
      category: "Software Engineering",
      level: "intermediate",
      skills: ["JavaScript", "React", "Express.js", "MongoDB"],
      goals: ["Learn TypeScript", "Master testing", "Deployment strategies"],
      availability: ["Weekdays 5-8 PM", "Weekends 9 AM-1 PM"],
      rating: 4.7,
      sessionsCompleted: 18,
      lastActive: "4 hours ago",
      bio: "Backend developer expanding into full-stack. Love building APIs and learning new technologies.",
    },
    {
      id: 5,
      name: "Maya Patel",
      email: "maya.patel@email.com",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      location: "Mumbai, India",
      timezone: "Asia/Kolkata",
      category: "Full-Stack Development",
      level: "advanced",
      skills: ["React", "Node.js", "Python", "Docker", "Kubernetes"],
      goals: [
        "Microservices architecture",
        "DevOps practices",
        "Team leadership",
      ],
      availability: ["Weekdays 8-11 PM", "Weekends 2-6 PM"],
      rating: 4.9,
      sessionsCompleted: 32,
      lastActive: "30 minutes ago",
      bio: "Senior developer with expertise in modern web technologies. Passionate about mentoring and best practices.",
    },
    {
      id: 6,
      name: "James Wilson",
      email: "james.wilson@email.com",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      location: "Melbourne, Australia",
      timezone: "Australia/Melbourne",
      category: "UI/UX Design",
      level: "intermediate",
      skills: ["Figma", "InVision", "User Testing", "Design Systems"],
      goals: ["Advanced prototyping", "Design leadership", "Accessibility"],
      availability: ["Weekdays 6-9 PM", "Weekends 9 AM-3 PM"],
      rating: 4.8,
      sessionsCompleted: 15,
      lastActive: "5 hours ago",
      bio: "UX designer focused on creating accessible and inclusive digital experiences. Love working with diverse users.",
    },
  ];

  const categories = [
    { id: "all", label: "All Students", icon: Users, count: students.length },
    {
      id: "ui-ux",
      label: "UI/UX Design",
      icon: Palette,
      count: students.filter((s) => s.category === "UI/UX Design").length,
    },
    {
      id: "software",
      label: "Software Engineering",
      icon: Code,
      count: students.filter((s) => s.category === "Software Engineering")
        .length,
    },
    {
      id: "fullstack",
      label: "Full-Stack",
      icon: Monitor,
      count: students.filter((s) => s.category === "Full-Stack Development")
        .length,
    },
  ];

  const filteredStudents = students.filter((student) => {
    const matchesCategory =
      activeFilter === "all" ||
      (activeFilter === "ui-ux" && student.category === "UI/UX Design") ||
      (activeFilter === "software" &&
        student.category === "Software Engineering") ||
      (activeFilter === "fullstack" &&
        student.category === "Full-Stack Development");

    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "rating":
        return b.rating - a.rating;
      case "sessions":
        return b.sessionsCompleted - a.sessionsCompleted;
      case "level":
        const levelOrder = { beginner: 1, intermediate: 2, advanced: 3 };
        return levelOrder[a.level] - levelOrder[b.level];
      default:
        return 0;
    }
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "advanced":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "UI/UX Design":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "Software Engineering":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Full-Stack Development":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <Layout>
      <Head>
        <title>All Students | Mentor Dashboard</title>
        <meta name="description" content="View and manage all your students" />
      </Head>

      <div
        className="min-h-screen w-full"
        style={{ backgroundColor: colors.background.primary }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1
              className="text-3xl font-bold mb-2"
              style={{ color: colors.text.primary }}
            >
              All Students
            </h1>
            <p className="text-lg" style={{ color: colors.text.secondary }}>
              Manage and view all your students across different categories
            </p>
          </div>

          {/* Filters and Search */}
          <div className="mb-6 flex flex-col lg:flex-row gap-4">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeFilter === category.id
                      ? "bg-green-600 text-white shadow-lg"
                      : isDarkMode
                      ? "bg-gray-800 hover:bg-gray-700 text-gray-200"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`}
                >
                  <category.icon className="w-4 h-4" />
                  <span className="font-medium">{category.label}</span>
                  <Badge variant="secondary" className="ml-1">
                    {category.count}
                  </Badge>
                </motion.button>
              ))}
            </div>

            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-3 ml-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search students or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                  style={{
                    backgroundColor:
                      colors.background.input || colors.background.primary,
                    borderColor: colors.border.primary,
                    color: colors.text.primary,
                  }}
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                style={{
                  backgroundColor:
                    colors.background.input || colors.background.primary,
                  borderColor: colors.border.primary,
                  color: colors.text.primary,
                }}
              >
                <option value="name">Sort by Name</option>
                <option value="rating">Sort by Rating</option>
                <option value="sessions">Sort by Sessions</option>
                <option value="level">Sort by Level</option>
              </select>
            </div>
          </div>

          {/* Students Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedStudents.map((student) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card
                  className="h-full hover:shadow-xl transition-all duration-300"
                  style={{
                    backgroundColor: colors.background.card,
                    borderColor: colors.border.primary,
                  }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <CardTitle
                            className="text-lg font-semibold"
                            style={{ color: colors.text.primary }}
                          >
                            {student.name}
                          </CardTitle>
                          <p
                            className="text-sm"
                            style={{ color: colors.text.secondary }}
                          >
                            {student.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">
                          {student.rating}
                        </span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Category and Level */}
                    <div className="flex flex-wrap gap-2">
                      <Badge className={getCategoryColor(student.category)}>
                        {student.category}
                      </Badge>
                      <Badge className={getLevelColor(student.level)}>
                        {student.level}
                      </Badge>
                    </div>

                    {/* Location and Timezone */}
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin
                        className="w-4 h-4"
                        style={{ color: colors.text.secondary }}
                      />
                      <span style={{ color: colors.text.secondary }}>
                        {student.location}
                      </span>
                    </div>

                    {/* Skills */}
                    <div>
                      <h4
                        className="text-sm font-medium mb-2"
                        style={{ color: colors.text.primary }}
                      >
                        Skills
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {student.skills.slice(0, 3).map((skill, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                        {student.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{student.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">
                          {student.sessionsCompleted}
                        </div>
                        <div
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          Sessions
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">
                          {student.lastActive}
                        </div>
                        <div
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          Last Active
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700">
                        <BookOpen className="w-4 h-4 mr-2" />
                        Schedule Session
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Target className="w-4 h-4 mr-2" />
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {sortedStudents.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3
                className="text-lg font-medium mb-2"
                style={{ color: colors.text.primary }}
              >
                No students found
              </h3>
              <p className="text-sm" style={{ color: colors.text.secondary }}>
                Try adjusting your filters or search terms
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MentorStudentsPage;
