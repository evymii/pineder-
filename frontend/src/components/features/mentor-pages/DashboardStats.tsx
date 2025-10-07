import React from "react";
import { Card, CardContent } from "../../../design/system/card";
import { Users, Calendar, AlertCircle, Coffee, IceCream } from "lucide-react";

interface DashboardStatsProps {
  cardBg: string;
  colors: any;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ cardBg, colors }) => {
  return (
    <div className="grid grid-cols-1 gap-6 mb-8 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
      {/* Pending Requests */}
      <Card className={`${cardBg} border-2 rounded-xl shadow-lg`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3
                className="mb-2 text-lg font-semibold"
                style={{ color: colors.text.primary }}
              >
                Pending Requests
              </h3>
              <p
                className="text-3xl font-bold"
                style={{ color: colors.text.primary }}
              >
                3
              </p>
            </div>
            <AlertCircle
              className="w-8 h-8"
              style={{ color: colors.text.primary }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Sessions */}
      <Card className={`${cardBg} border-2 rounded-xl shadow-lg`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3
                className="mb-2 text-lg font-semibold"
                style={{ color: colors.text.primary }}
              >
                Sessions
              </h3>
              <p
                className="text-3xl font-bold"
                style={{ color: colors.text.primary }}
              >
                2
              </p>
            </div>
            <Calendar
              className="w-8 h-8"
              style={{ color: colors.text.primary }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Coffee Points */}
      <Card className={`${cardBg} border-2 rounded-xl shadow-lg`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3
                className="mb-2 text-lg font-semibold"
                style={{ color: colors.text.primary }}
              >
                Coffee Points
              </h3>
              <p
                className="text-3xl font-bold"
                style={{ color: colors.text.primary }}
              >
                12
              </p>
            </div>
            <Coffee
              className="w-8 h-8"
              style={{ color: colors.text.primary }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Ice Cream Points */}
      <Card className={`${cardBg} border-2 rounded-xl shadow-lg`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3
                className="mb-2 text-lg font-semibold"
                style={{ color: colors.text.primary }}
              >
                Ice Cream Points
              </h3>
              <p
                className="text-3xl font-bold"
                style={{ color: colors.text.primary }}
              >
                8
              </p>
            </div>
            <IceCream
              className="w-8 h-8"
              style={{ color: colors.text.primary }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardStats;
