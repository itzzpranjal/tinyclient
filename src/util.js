import axios from "axios";

const getCurrentUser = () => {
  const user = localStorage.getItem("loggedInUser");

  if (user) {
    return JSON.parse(user);
  }
  return null;
};

const getAuthHeaders = () => {
  const user = getCurrentUser();
  if (!user?.token) return {};

  return {
    Authorization: `Bearer ${user.token}`,
  };
};

const isLoggedIn = () => Boolean(getCurrentUser());

const generateVisitorId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 10)}`;
};

const ensureGuestSession = async () => {
  try {
    const existingUser = getCurrentUser();
    if (existingUser?.token) {
      return existingUser;
    }

    let visitorId = localStorage.getItem("violetVisitorId");
    if (!visitorId) {
      visitorId = generateVisitorId();
      localStorage.setItem("violetVisitorId", visitorId);
    }

    const response = await axios.post(`${import.meta.env.VITE_API_URL}/guest-access`, {
      visitorId,
    });

    if (response?.data?.success) {
      const userWithToken = { ...response.data.user, token: response.data.token };
      localStorage.setItem("loggedInUser", JSON.stringify(userWithToken));
      localStorage.setItem("violetVisitorId", response.data.visitorId || visitorId);
      return userWithToken;
    }
  } catch (error) {
    console.error("Failed to establish guest session:", error?.response?.data || error.message);
  }
  return null;
};

export { getCurrentUser, getAuthHeaders, isLoggedIn, ensureGuestSession };