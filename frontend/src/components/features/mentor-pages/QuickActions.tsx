import React from "react";
import { Button } from "../../../design/system/button";
import { Calendar, Users } from "lucide-react";
import Link from "next/link";

const QuickActions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2
        className="text-xl font-bold"
        style={{ color: "var(--text-primary)" }}
      >
        Quick Actions
      </h2>
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-6">
        <Link href="/mentor/availability" className="flex-1 sm:flex-none">
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 sm:w-auto">
            <Calendar className="w-5 h-5 mr-2" />
            Manage Availability
          </Button>
        </Link>

        <Link href="/mentor/students" className="flex-1 sm:flex-none">
          <Button
            variant="outline"
            className="w-full border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-medium px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 sm:w-auto"
          >
            <Users className="w-5 h-5 mr-2" />
            View All Students
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default QuickActions;
