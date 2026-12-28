// The repo is public, so these come from the environment (.env locally, build variables in Coolify).
export default {
  email: process.env.RESUME_EMAIL || "",
  phone: process.env.RESUME_PHONE || "",
  pdf: "/Mark Starkman Resume.pdf",
};
