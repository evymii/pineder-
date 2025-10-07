import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../design/system/card";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface PerformanceOverviewProps {
  cardBg: string;
  colors: any;
}

const PerformanceOverview: React.FC<PerformanceOverviewProps> = ({
  cardBg,
  colors,
}) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="mb-8">
      {/* Recent Activity Card - Full Width */}
      <Card className={`${cardBg} border-2 rounded-xl shadow-lg`}>
        <CardHeader>
          <CardTitle
            className="text-xl font-bold"
            style={{ color: colors.text.primary }}
          >
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Scrollable Activity List */}
          <div
            className="max-h-64 overflow-y-auto space-y-4 pr-2"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: isDarkMode
                ? "#4B5563 #1F2937"
                : "#D1D5DB #F9FAFB",
            }}
          >
            {/* Alex Chen */}
            <div
              className="flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] hover:shadow-md"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(0, 0, 0, 0.02)",
                border: `1px solid ${
                  isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"
                }`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p
                    className="text-sm font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    Alex Chen
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Calculus Integration
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 text-xs text-green-800 bg-green-100 dark:text-green-200 dark:bg-green-900/30 rounded-full font-medium border border-green-200 dark:border-green-700/50">
                completed
              </span>
            </div>

            {/* Sarah Johnson */}
            <div
              className="flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] hover:shadow-md"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(0, 0, 0, 0.02)",
                border: `1px solid ${
                  isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"
                }`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p
                    className="text-sm font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    Sarah Johnson
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Organic Chemistry
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 text-xs text-blue-800 bg-blue-100 dark:text-blue-200 dark:bg-blue-900/30 rounded-full font-medium border border-blue-200 dark:border-blue-700/50">
                scheduled
              </span>
            </div>

            {/* Additional activities for scrolling demonstration */}
            <div
              className="flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] hover:shadow-md"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(0, 0, 0, 0.02)",
                border: `1px solid ${
                  isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"
                }`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p
                    className="text-sm font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    Mike Wilson
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Data Structures
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 text-xs text-purple-800 bg-purple-100 dark:text-purple-200 dark:bg-purple-900/30 rounded-full font-medium border border-purple-200 dark:border-purple-700/50">
                in progress
              </span>
            </div>

            <div
              className="flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] hover:shadow-md"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(0, 0, 0, 0.02)",
                border: `1px solid ${
                  isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"
                }`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div>
                  <p
                    className="text-sm font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    Lisa Park
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Web Development
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 text-xs text-orange-800 bg-orange-100 dark:text-orange-200 dark:bg-orange-900/30 rounded-full font-medium border border-orange-200 dark:border-orange-700/50">
                pending
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PerformanceOverview;
