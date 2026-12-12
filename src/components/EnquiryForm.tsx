import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useSearchParams } from "react-router";
import { company } from "../data/company";
import { products } from "../data/products";
import { services } from "../data/services";

const enquiryTypes = [
  "General Enquiry",
  "Service Enquiry",
  "Product Enquiry",
  "Request a Quote",
  "AMC Enquiry",
  "Technical Support Enquiry",
];

const categories = [
  ...new Set([
    ...services.map((service) => service.title),
    ...products.map((product) => product.name),
  ]),
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHAR_PATTERN = /^[+\d\s().-]+$/;
const MAX_MAILTO_LENGTH = 1800;

type FieldKey = "name" | "email" | "phone" | "enquiryType" | "subject" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;

type PreparedDraft = {
  href: string;
  plainText: string;
  isTruncatedForMailto: boolean;
};

function buildMailtoHref(subject: string, body: string): { href: string; truncated: boolean } {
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

export default function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const requestedType = searchParams.get("type") ?? "";
  const requestedCategory = searchParams.get("category") ?? "";
  const requestedSubject = searchParams.get("subject") ?? "";
  const resolvedType = enquiryTypes.includes(requestedType)
    ? requestedType
    : "General Enquiry";
  const resolvedCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "";

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState(resolvedType);
  const [category, setCategory] = useState(resolvedCategory);
  const [subject, setSubject] = useState(requestedSubject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<PreparedDraft | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    setEnquiryType(resolvedType);
    setCategory(resolvedCategory);
    setSubject(requestedSubject);
    setErrors({});
    setPreparedDraft(null);
    setCopyStatus("idle");
  }, [resolvedType, resolvedCategory, requestedSubject]);

  function clearFieldState(field?: FieldKey) {
    setPreparedDraft(null);
    setCopyStatus("idle");
    if (field && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate(): FieldErrors {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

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
    if (!enquiryTypes.includes(enquiryType)) {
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreparedDraft(null);
      const firstKey = Object.keys(nextErrors)[0] as FieldKey;
      const idMap: Record<FieldKey, string> = {
        name: "enquiry-name",
        email: "enquiry-email",
        phone: "enquiry-phone",
        enquiryType: "enquiry-type",
        subject: "enquiry-subject",
        message: "enquiry-message",
      };
      document.getElementById(idMap[firstKey])?.focus();
      return;
    }

    setErrors({});
    const trimmedSubject = subject.trim();
    const body = [
      `Enquiry type: ${enquiryType}`,
      `Service or product: ${category || "Not specified"}`,
      `Name: ${name.trim()}`,
      `Company: ${companyName.trim() || "Not specified"}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim() || "Not specified"}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n");

    const { href, truncated } = buildMailtoHref(trimmedSubject, body);
    const plainText = `To: ${company.email}\nSubject: ${trimmedSubject}\n\n${body}`;
    setPreparedDraft({ href, plainText, isTruncatedForMailto: truncated });
    setCopyStatus("idle");
  }

  async function handleCopy() {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.plainText);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="enquiry-form-card">
      <div className="enquiry-form-card__intro">
        <p className="eyebrow">Tell us what you need</p>
        <h2>Start a conversation</h2>
        <p>
          Share a few details and we’ll prepare an enquiry for your email
          application.
        </p>
      </div>
      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="enquiry-name">Full name <span aria-hidden="true">*</span></label>
            <input
              id="enquiry-name"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearFieldState("name");
              }}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "enquiry-name-error" : undefined}
              placeholder="Your name"
            />
            {errors.name && (
              <p className="form-field__error" id="enquiry-name-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-company">Company or organization</label>
            <input
              id="enquiry-company"
              name="company"
              autoComplete="organization"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                clearFieldState();
              }}
              placeholder="Organization name"
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-email">Email address <span aria-hidden="true">*</span></label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldState("email");
              }}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "enquiry-email-error" : undefined}
              placeholder="you@company.com"
            />
            {errors.email && (
              <p className="form-field__error" id="enquiry-email-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-phone">Phone number</label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldState("phone");
              }}
              aria-invalid={errors.phone ? "true" : undefined}
              aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
              placeholder="+91"
            />
            {errors.phone && (
              <p className="form-field__error" id="enquiry-phone-error" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-type">Enquiry type <span aria-hidden="true">*</span></label>
            <select
              id="enquiry-type"
              name="enquiryType"
              value={enquiryType}
              onChange={(e) => {
                setEnquiryType(e.target.value);
                clearFieldState("enquiryType");
              }}
              aria-invalid={errors.enquiryType ? "true" : undefined}
              aria-describedby={errors.enquiryType ? "enquiry-type-error" : undefined}
              required
            >
              {enquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.enquiryType && (
              <p className="form-field__error" id="enquiry-type-error" role="alert">
                {errors.enquiryType}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-category">Service or product category</label>
            <select
              id="enquiry-category"
              name="category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                clearFieldState();
              }}
            >
              <option value="">Choose a category (optional)</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field form-field--full">
            <label htmlFor="enquiry-subject">Subject <span aria-hidden="true">*</span></label>
            <input
              id="enquiry-subject"
              name="subject"
              required
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                clearFieldState("subject");
              }}
              aria-invalid={errors.subject ? "true" : undefined}
              aria-describedby={errors.subject ? "enquiry-subject-error" : undefined}
              placeholder="A short subject for your enquiry"
            />
            {errors.subject && (
              <p className="form-field__error" id="enquiry-subject-error" role="alert">
                {errors.subject}
              </p>
            )}
          </div>
          <div className="form-field form-field--full">
            <label htmlFor="enquiry-message">Message <span aria-hidden="true">*</span></label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearFieldState("message");
              }}
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={errors.message ? "enquiry-message-error" : undefined}
              placeholder="Tell us about your requirements"
            />
            {errors.message && (
              <p className="form-field__error" id="enquiry-message-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>
        </div>
        <div className="form-submit-row">
          <button className="button" type="submit">
            Prepare email <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <p>Required fields are marked with an asterisk.</p>
        </div>
        {preparedDraft && (
          <div className="form-feedback" role="status" aria-live="polite">
            <div className="form-feedback__icon">
              <Check size={17} aria-hidden="true" />
            </div>
            <div>
              <strong>Your enquiry draft is ready.</strong>
              <p>
                Open your email application to review and send it to{" "}
                <a href={preparedDraft.href}>{company.email}</a>. This website does not
                send or store submissions automatically.
              </p>
              {preparedDraft.isTruncatedForMailto && (
                <p className="form-feedback__warning">
                  Your message is long for a mailto link and was shortened in the email-app link.
                  Use “Copy enquiry details” below to copy the full message.
                </p>
              )}
              <div className="form-feedback__actions">
                <a className="text-link" href={preparedDraft.href}>
                  Open email application <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="button button--outline button--small"
                  onClick={handleCopy}
                >
                  <Copy size={14} aria-hidden="true" />
                  {copyStatus === "copied"
                    ? "Copied to clipboard"
                    : copyStatus === "failed"
                      ? "Copy failed"
                      : "Copy enquiry details"}
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
