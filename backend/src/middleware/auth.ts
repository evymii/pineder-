import { Request, Response, NextFunction } from "express";
import User from "../models/User";
import Student from "../models/Student";
import { logger } from "../utils/logger";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
    email: string;
    dbId?: string;
  };
  file?: {
    fieldname: string;
    originalname: string;
    mimetype: string;
    buffer: Buffer;
    size: number;
  };
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userRole = req.headers["x-user-role"] as string;
    const userEmail = req.headers["x-user-email"] as string;
    const userId = req.headers["x-user-id"] as string;
    const authToken = req.headers.authorization?.replace("Bearer ", "");

    if (!userRole || !userEmail || !userId) {
      logger.warn("Missing authentication headers", {
        ip: req.ip,
        userAgent: req.get("User-Agent"),
      });
      return res.status(401).json({
        success: false,
        error: "Authentication required",
      });
    }

    const emailLower = userEmail.toLowerCase();
    let expectedRole = "other";

    if (emailLower.endsWith("@nest.edu.mn")) {
      expectedRole = "student";
    } else if (emailLower.endsWith("@gmail.com")) {
      expectedRole = "mentor";
    }

    if (userRole !== expectedRole) {
      logger.warn("Role mismatch", {
        email: userEmail,
        providedRole: userRole,
        expectedRole,
        ip: req.ip,
      });
      return res.status(403).json({
        success: false,
        error: "Invalid user role for this email domain",
      });
    }

    // Find or create user record
    let dbUser = await User.findOne({ email: userEmail });

    if (!dbUser) {
      logger.info("User not found in database, creating basic user record", {
        email: userEmail,
      });

      try {
        // Create a basic user record
        dbUser = await User.create({
          email: userEmail,
          firstName: "User", // Temporary placeholder
          lastName: "User", // Temporary placeholder
          role: userRole,
          profileCompleted: false,
        });

        logger.info("Basic user record created", {
          userId: dbUser._id?.toString(),
          email: userEmail,
        });

        // If this is a student, also create a basic student profile
        if (userRole === "student") {
          try {
            await Student.create({
              userId: dbUser._id,
              grade: "Beginner",
              subjects: [],
              goals: [],
              studentCode: userEmail.split("@")[0] || "student",
              major: "Computer Science", // Default major
            });
            logger.info("Basic student profile created", {
              userId: dbUser._id?.toString(),
              email: userEmail,
            });
          } catch (studentError) {
            logger.error("Failed to create basic student profile", {
              error: studentError,
              email: userEmail,
            });
            // Don't fail the request if student profile creation fails
          }
        }
      } catch (createError) {
        logger.error("Failed to create basic user record", {
          error: createError,
          email: userEmail,
        });
        return res.status(500).json({
          success: false,
          error: "Failed to create user profile",
        });
      }
    }

    req.user = {
      id: userId,
      role: userRole,
      email: userEmail,
      dbId: dbUser._id?.toString(),
    };

    logger.info("User authenticated", {
      userId,
      email: userEmail,
      role: userRole,
    });

    next();
  } catch (error) {
    logger.error("Authentication error", { error, ip: req.ip });
    return res.status(500).json({
      success: false,
      error: "Authentication failed",
    });
  }
};

export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Authentication required",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      logger.warn("Insufficient permissions", {
        userRole: req.user.role,
        requiredRoles: allowedRoles,
        email: req.user.email,
      });
      return res.status(403).json({
        success: false,
        error: "Insufficient permissions",
      });
    }

    next();
  };
};

export const requireStudent = requireRole(["student"]);
export const requireMentor = requireRole(["mentor"]);
export const requireAdmin = requireRole(["admin"]);
