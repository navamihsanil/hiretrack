// Shared validation used by the form (client) and the API (server).
export const STATUSES = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];
export const JOB_TYPES = ["Internship", "Full-time", "Part-time", "Contract"];

export function validateApplication(data) {
  const errors = {};
  if (!data.company || !data.company.trim()) errors.company = "Company is required";
  if (!data.role || !data.role.trim()) errors.role = "Role is required";
  if (data.status && !STATUSES.includes(data.status)) errors.status = "Invalid status";
  if (data.jobType && !JOB_TYPES.includes(data.jobType)) errors.jobType = "Invalid job type";
  if (data.url) {
    try {
      const u = new URL(data.url);
      if (!["http:", "https:"].includes(u.protocol)) throw new Error();
    } catch {
      errors.url = "Enter a valid link starting with http:// or https://";
    }
  }
  if (data.deadline && Number.isNaN(Date.parse(data.deadline))) {
    errors.deadline = "Invalid date";
  }
  return errors;
}

// Keep only known fields so nothing unexpected is saved
export function cleanApplication(data) {
  return {
    company: String(data.company || "").trim(),
    role: String(data.role || "").trim(),
    location: String(data.location || "").trim(),
    jobType: data.jobType || "Internship",
    status: data.status || "Applied",
    deadline: data.deadline || "",
    url: String(data.url || "").trim(),
    skills: Array.isArray(data.skills)
      ? data.skills.map((s) => String(s).trim()).filter(Boolean)
      : [],
    description: String(data.description || ""),
    notes: String(data.notes || ""),
  };
}
