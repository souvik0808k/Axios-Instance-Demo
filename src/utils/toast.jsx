import { toast } from "react-hot-toast";

// Info Toast
export const showInfo = (message) => {
  toast(message, {
    icon: "ℹ️",
  });
};

// Success Toast
export const showSuccess = (message) => {
  toast.success(message);
};

// Error Toast
export const showError = (message) => {
  toast.error(message);
};