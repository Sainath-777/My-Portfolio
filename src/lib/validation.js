/**
 * Comprehensive Form Validation Utility
 * Supports English and Tamil error messaging with accessible validation rules.
 */

export const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export const PHONE_REGEX = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;

export const VALIDATION_MESSAGES = {
  name: {
    required: {
      en: "Name is required.",
      ta: "பெயர் அவசியம்.",
    },
    tooShort: {
      en: "Name must be at least 2 characters.",
      ta: "பெயர் குறைந்தது 2 எழுத்துகள் இருக்க வேண்டும்.",
    },
    tooLong: {
      en: "Name cannot exceed 80 characters.",
      ta: "பெயர் 80 எழுத்துகளுக்கு மிகாமல் இருக்க வேண்டும்.",
    },
  },
  email: {
    required: {
      en: "Email address is required.",
      ta: "மின்னஞ்சல் முகவரி அவசியம்.",
    },
    invalid: {
      en: "Please enter a valid email address.",
      ta: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
    },
    tooLong: {
      en: "Email cannot exceed 120 characters.",
      ta: "மின்னஞ்சல் முகவரி மிக நீளமாக உள்ளது.",
    },
  },
  phone: {
    invalid: {
      en: "Please enter a valid phone number (at least 7 digits).",
      ta: "சரியான தொலைபேசி எண்ணை உள்ளிடவும் (குறைந்தது 7 இலக்கங்கள்).",
    },
    tooLong: {
      en: "Phone number cannot exceed 25 characters.",
      ta: "தொலைபேசி எண் 25 எழுத்துகளுக்கு மிகாமல் இருக்க வேண்டும்.",
    },
  },
  company: {
    tooLong: {
      en: "Company name cannot exceed 100 characters.",
      ta: "நிறுவன பெயர் 100 எழுத்துகளுக்கு மிகாமல் இருக்க வேண்டும்.",
    },
  },
  message: {
    required: {
      en: "Message is required.",
      ta: "செய்தி அவசியம்.",
    },
    tooShort: {
      en: "Message must be at least 5 characters.",
      ta: "செய்தி குறைந்தது 5 எழுத்துகள் இருக்க வேண்டும்.",
    },
    tooLong: {
      en: "Message cannot exceed 3000 characters.",
      ta: "செய்தி 3000 எழுத்துகளுக்கு மிகாமல் இருக்க வேண்டும்.",
    },
  },
};

/**
 * Validates a single field by name.
 * @param {string} field - Field identifier ('name', 'email', 'phone', 'company', 'message')
 * @param {string} value - Current value
 * @param {string} lang - Language code ('en' or 'ta')
 * @returns {string|null} - Error message or null if valid
 */
export function validateField(field, value, lang = "en") {
  const currentLang = lang?.startsWith("ta") ? "ta" : "en";
  const val = typeof value === "string" ? value : "";
  const trimmed = val.trim();

  switch (field) {
    case "name":
    case "user_name": {
      if (!trimmed) {
        return VALIDATION_MESSAGES.name.required[currentLang];
      }
      if (trimmed.length < 2) {
        return VALIDATION_MESSAGES.name.tooShort[currentLang];
      }
      if (trimmed.length > 80) {
        return VALIDATION_MESSAGES.name.tooLong[currentLang];
      }
      return null;
    }

    case "email":
    case "user_email": {
      if (!trimmed) {
        return VALIDATION_MESSAGES.email.required[currentLang];
      }
      if (trimmed.length > 120) {
        return VALIDATION_MESSAGES.email.tooLong[currentLang];
      }
      if (!EMAIL_REGEX.test(trimmed)) {
        return VALIDATION_MESSAGES.email.invalid[currentLang];
      }
      return null;
    }

    case "phone": {
      if (!trimmed) {
        return null; // Phone is optional
      }
      if (trimmed.length > 25) {
        return VALIDATION_MESSAGES.phone.tooLong[currentLang];
      }
      // Must match basic format and have between 7 and 15 digits
      const digitsOnly = trimmed.replace(/\D/g, "");
      if (!PHONE_REGEX.test(trimmed) || digitsOnly.length < 7 || digitsOnly.length > 15) {
        return VALIDATION_MESSAGES.phone.invalid[currentLang];
      }
      return null;
    }

    case "company": {
      if (!trimmed) {
        return null; // Company is optional
      }
      if (trimmed.length > 100) {
        return VALIDATION_MESSAGES.company.tooLong[currentLang];
      }
      return null;
    }

    case "message": {
      if (!trimmed) {
        return VALIDATION_MESSAGES.message.required[currentLang];
      }
      if (trimmed.length < 5) {
        return VALIDATION_MESSAGES.message.tooShort[currentLang];
      }
      if (trimmed.length > 3000) {
        return VALIDATION_MESSAGES.message.tooLong[currentLang];
      }
      return null;
    }

    default:
      return null;
  }
}

/**
 * Validates an entire contact form payload.
 * @param {Record<string, string>} values - Map of form field values
 * @param {string} lang - Language code ('en' or 'ta')
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateContactForm(values, lang = "en") {
  const errors = {};

  const nameError = validateField("name", values.name || values.user_name, lang);
  if (nameError) errors.name = nameError;

  const emailError = validateField("email", values.email || values.user_email, lang);
  if (emailError) errors.email = emailError;

  if (values.phone !== undefined) {
    const phoneError = validateField("phone", values.phone, lang);
    if (phoneError) errors.phone = phoneError;
  }

  if (values.company !== undefined) {
    const companyError = validateField("company", values.company, lang);
    if (companyError) errors.company = companyError;
  }

  const messageError = validateField("message", values.message, lang);
  if (messageError) errors.message = messageError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
