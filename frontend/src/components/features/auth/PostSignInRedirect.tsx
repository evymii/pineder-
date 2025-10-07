import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { useEmailRouting } from "../../../core/hooks/useEmailRouting";

export function PostSignInRedirect() {
  const { user, isSignedIn, isLoaded } = useUser();
  const router = useRouter();
  const { getUserRole, getRedirectPath } = useEmailRouting();
  const [hasRedirected, setHasRedirected] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !isLoaded || !isSignedIn || !user || hasRedirected) return;

    const primaryEmail = user.primaryEmailAddress?.emailAddress;
    if (!primaryEmail) return;

    const userRole = getUserRole(primaryEmail);

    const currentPath = router.pathname;
    const isOnValidPage =
      currentPath === "/" ||
      currentPath === "/dashboard" ||
      currentPath === "/user/dashboard" ||
      currentPath === "/user/student-dashboard" ||
      currentPath === "/mentor/dashboard" ||
      currentPath.startsWith("/profile/");

    if (isOnValidPage) {
      console.log("User is on valid page, not redirecting");
      setHasRedirected(true);
      return;
    }

    console.log("Redirecting to profile creation page");
    const redirectPath = getRedirectPath(userRole);
    router.push(redirectPath);
    setHasRedirected(true);
  }, [
    isClient,
    isLoaded,
    isSignedIn,
    user,
    hasRedirected,
    getUserRole,
    getRedirectPath,
    router,
  ]);

  if (!isClient) return null;

  return null;
}
