import { Response } from "express";
import Mentor from "../../models/Mentor";
import User from "../../models/User";
import Session from "../../models/Session";
import { logger } from "../../utils/logger";
import { sendSuccess, sendError } from "../../utils/helpers";
import { AuthRequest } from "../../middleware/auth";

export const getMentorAvailability = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { user: authUser } = req;

    if (!authUser) {
      return sendError(res, "User not authenticated", 401);
    }

    if (authUser.role !== "mentor") {
      return sendError(res, "Only mentors can view availability", 403);
    }

    const dbUser = await User.findOne({ email: authUser.email });
    if (!dbUser) {
      return sendError(res, "User not found", 404);
    }

    const mentor = await Mentor.findOne({ userId: dbUser._id });
    if (!mentor) {
      return sendError(res, "Mentor profile not found", 404);
    }

    return sendSuccess(res, {
      availability: mentor.availability || [],
    });
  } catch (error) {
    console.error("Error getting mentor availability:", error);
    return sendError(res, "Failed to get mentor profile", 500);
  }
};

export const getMentorBookedSlots = async (req: AuthRequest, res: Response) => {
  try {
    const { mentorId } = req.params;

    if (!mentorId) {
      return sendError(res, "Mentor ID is required", 400);
    }

    const mentor = await Mentor.findById(mentorId);
    if (!mentor) {
      return sendError(res, "Mentor not found", 404);
    }

    const bookedSessions = await Session.find({
      mentorId: mentor._id,
      status: { $in: ["approved", "requested"] },
    }).select("startTime endTime status");

    const bookedSlots = bookedSessions.map((session) => {
      const startDate = new Date(session.startTime);
      return {
        date: startDate.toISOString().split("T")[0],
        time: startDate.toTimeString().slice(0, 5),
        status: session.status,
      };
    });

    return sendSuccess(res, {
      bookedSlots,
    });
  } catch (error) {
    console.error("Error getting mentor booked slots:", error);
    return sendError(res, "Failed to get booked slots", 500);
  }
};

/**
 * Update mentor availability
 * PUT /api/mentors/availability
 */
export const updateMentorAvailability = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { user: authUser } = req;

    if (!authUser) {
      return sendError(res, "User not authenticated", 401);
    }

    if (authUser.role !== "mentor") {
      return sendError(res, "Only mentors can update availability", 403);
    }

    const { availability } = req.body;

    if (!availability || !Array.isArray(availability)) {
      return sendError(res, "Availability data is required", 400);
    }

    const dbUser = await User.findOne({ email: authUser.email });
    if (!dbUser) {
      return sendError(res, "User not found", 404);
    }

    const mentor = await Mentor.findOne({ userId: dbUser._id });
    if (!mentor) {
      return sendError(res, "Mentor profile not found", 404);
    }

    mentor.availability = availability;
    await mentor.save();

    return sendSuccess(
      res,
      { availability: mentor.availability },
      "Availability updated successfully"
    );
  } catch (error) {
    console.error("Error updating mentor availability:", error);
    return sendError(res, "Failed to update availability", 500);
  }
};
