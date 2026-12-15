import { company } from "../data/company";
import { products } from "../data/products";
import { services } from "../data/services";

export const enquiryTypes = [
  "General Enquiry",
  "Service Enquiry",
  "Product Enquiry",
  "Request a Quote",
  "AMC Enquiry",
  "Technical Support Enquiry",
];

export const categories = [
  ...new Set([
    ...services.map((service) => service.title),
    ...products.map((product) => product.name),
  ]),
];

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_CHAR_PATTERN = /^[+\d\s().-]+$/;
export const MAX_MAILTO_LENGTH = 1800;

export type FieldKey = "name" | "email" | "phone" | "enquiryType" | "subject" | "message";
export type FieldErrors = Partial<Record<FieldKey, string>>;

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  subject: string;
  message: string;
};

export function validateEnquiry(input: EnquiryInput): FieldErrors {
  const nextErrors: FieldErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    nextErrors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    nextErrors.email = "Please enter a valid email address (for example, name@company.com).";
  }
  if (trimmedPhone) {
    const digits = trimmedPhone.replace(/\D/g, "");
    if (!PHONE_CHAR_PATTERN.test(trimmedPhone) || digits.length < 7 || digits.length > 15) {
      nextErrors.phone = "Please enter a valid phone number (7 to 15 digits) or leave this blank.";
    }
  }
  if (!enquiryTypes.includes(input.enquiryType)) {
    nextErrors.enquiryType = "Please select a valid enquiry type.";
  }
  if (!trimmedSubject) {
    nextErrors.subject = "Please enter a subject for your enquiry.";
  }
  if (trimmedMessage.length < 5) {
    nextErrors.message = "Please enter your requirements (at least 5 characters).";
  }
  return nextErrors;
}

export function buildMailtoHref(subject: string, body: string): { href: string; truncated: boolean } {
  const full = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (full.length <= MAX_MAILTO_LENGTH) {
    return { href: full, truncated: false };
  }

  const notice = "\n\n[Message truncated for email link length. Please paste the full copied text.]";
  let low = 0;
  let high = body.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${body.slice(0, mid)}${notice}`;
    const url = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(candidate)}`;
    if (url.length <= MAX_MAILTO_LENGTH) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  const safeBody = `${body.slice(0, low)}${notice}`;
  return {
    href: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(safeBody)}`,
    truncated: true,
  };
}
