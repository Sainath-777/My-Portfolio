export const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export const PHONE_REGEX = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 120 },
  phone: { max: 30 },
  company: { max: 100 },
  message: { min: 5, max: 3000 },
  subject: { max: 150 },
};

export const trimText = value => typeof value === "string" ? value.trim() : "";

export function validateField(field, value) {
  const text = trimText(value);
  const limits = CONTACT_LIMITS[field];
  switch (field) {
    case "name":
      if (!text) return "Name is required.";
      if (text.length < limits.min) return "Name must be at least " + limits.min + " characters.";
      if (text.length > limits.max) return "Name cannot exceed " + limits.max + " characters.";
      break;
    case "email":
      if (!text) return "Email address is required.";
      if (text.length > limits.max) return "Email cannot exceed " + limits.max + " characters.";
      if (!EMAIL_REGEX.test(text)) return "Please enter a valid email address.";
      break;
    case "phone": {
      if (!text) break;
      if (text.length > limits.max) return "Phone number cannot exceed " + limits.max + " characters.";
      const digits = text.replace(/D/g, "").length;
      if (!PHONE_REGEX.test(text) || digits < 7 || digits > 15) {
        return "Please enter a valid phone number (7 to 15 digits).";
      }
      break;
    }
    case "company":
      if (text.length > limits.max) return "Company name cannot exceed " + limits.max + " characters.";
      break;
    case "message":
      if (!text) return "Message is required.";
      if (text.length < limits.min) return "Message must be at least " + limits.min + " characters.";
      if (text.length > limits.max) return "Message cannot exceed " + limits.max + " characters.";
      break;
  }
  return null;
}

export function validateContactForm(values) {
  const errors = {};
  for (const field of ["name", "email", "phone", "company", "message"]) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return { isValid: Object.keys(errors).length === 0, errors };
}
