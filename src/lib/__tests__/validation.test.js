import { describe, it, expect } from "vitest";
import { validateField, validateContactForm } from "../validation";

describe("Form Validation Utility", () => {
  describe("validateField - Name", () => {
    it("should return required error when empty or whitespace only", () => {
      expect(validateField("name", "")).toBe("Name is required.");
      expect(validateField("name", "   ")).toBe("Name is required.");
      expect(validateField("name", "", "ta")).toBe("பெயர் அவசியம்.");
    });

    it("should return tooShort error when less than 2 characters", () => {
      expect(validateField("name", "A")).toBe("Name must be at least 2 characters.");
      expect(validateField("name", "A", "ta")).toBe("பெயர் குறைந்தது 2 எழுத்துகள் இருக்க வேண்டும்.");
    });

    it("should accept valid names", () => {
      expect(validateField("name", "Sainath")).toBeNull();
      expect(validateField("name", "மாதிரி பெயர்", "ta")).toBeNull();
      expect(validateField("name", "John Doe")).toBeNull();
    });
  });

  describe("validateField - Email", () => {
    it("should return required error when empty or whitespace", () => {
      expect(validateField("email", "")).toBe("Email address is required.");
      expect(validateField("email", "   ")).toBe("Email address is required.");
      expect(validateField("email", "", "ta")).toBe("மின்னஞ்சல் முகவரி அவசியம்.");
    });

    it("should reject invalid email formats", () => {
      expect(validateField("email", "not-an-email")).toBe("Please enter a valid email address.");
      expect(validateField("email", "user@")).toBe("Please enter a valid email address.");
      expect(validateField("email", "user@domain")).toBe("Please enter a valid email address.");
      expect(validateField("email", "@domain.com")).toBe("Please enter a valid email address.");
    });

    it("should accept valid email addresses", () => {
      expect(validateField("email", "user@example.com")).toBeNull();
      expect(validateField("email", "test.user+tag@domain.co.in")).toBeNull();
    });
  });

  describe("validateField - Phone", () => {
    it("should allow empty phone because it is optional", () => {
      expect(validateField("phone", "")).toBeNull();
      expect(validateField("phone", "   ")).toBeNull();
    });

    it("should reject non-phone formats or numbers with fewer than 7 digits", () => {
      expect(validateField("phone", "12345")).toBe(
        "Please enter a valid phone number (at least 7 digits)."
      );
      expect(validateField("phone", "abcdefg")).toBe(
        "Please enter a valid phone number (at least 7 digits)."
      );
    });

    it("should accept valid phone numbers", () => {
      expect(validateField("phone", "+91 98765 43210")).toBeNull();
      expect(validateField("phone", "(555) 123-4567")).toBeNull();
      expect(validateField("phone", "9876543210")).toBeNull();
    });
  });

  describe("validateField - Message", () => {
    it("should return required error when empty or whitespace", () => {
      expect(validateField("message", "")).toBe("Message is required.");
      expect(validateField("message", "   ")).toBe("Message is required.");
      expect(validateField("message", "", "ta")).toBe("செய்தி அவசியம்.");
    });

    it("should return tooShort error when less than 5 characters", () => {
      expect(validateField("message", "Hi")).toBe("Message must be at least 5 characters.");
      expect(validateField("message", "Test", "ta")).toBe(
        "செய்தி குறைந்தது 5 எழுத்துகள் இருக்க வேண்டும்."
      );
    });

    it("should accept valid messages", () => {
      expect(validateField("message", "Hello, I would like to build a project.")).toBeNull();
    });
  });

  describe("validateContactForm", () => {
    it("should flag all errors when empty form submitted", () => {
      const res = validateContactForm({ name: "", email: "", message: "" }, "en");
      expect(res.isValid).toBe(false);
      expect(res.errors.name).toBeDefined();
      expect(res.errors.email).toBeDefined();
      expect(res.errors.message).toBeDefined();
    });

    it("should pass when valid form submitted", () => {
      const res = validateContactForm(
        {
          name: "G Sainath Reddy",
          email: "sender@example.com",
          phone: "+91 9876543210",
          message: "Looking forward to working together on this project.",
        },
        "en"
      );
      expect(res.isValid).toBe(true);
      expect(Object.keys(res.errors).length).toBe(0);
    });
  });
});
