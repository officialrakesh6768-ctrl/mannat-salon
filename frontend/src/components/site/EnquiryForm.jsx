import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { ALL_SERVICES, BUSINESS } from "../../data/site";
import { sendEnquiry } from "../../lib/emailService";

const EMPTY = { name: "", email: "", phone: "", service: "", date: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{7,20}$/;
const today = () => new Date().toISOString().split("T")[0];

const validate = (v, full) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (full && !v.service) e.service = "Please choose a service.";
  if (full && !v.date) e.date = "Please choose a preferred date.";
  if (full && v.date && v.date < today()) e.date = "Please choose a date from today onwards.";
  if (!full && v.message.trim().length < 5) e.message = "Please write a short message.";
  return e;
};

const Field = ({ label, error, id, children }) => (
  <div className="field">
    <label htmlFor={id} className="field-label">{label}</label>
    {children}
    {error && <p className="field-error" role="alert" data-testid={`${id}-error`}>{error}</p>}
  </div>
);

export const EnquiryForm = ({ variant = "booking", presetService = "" }) => {
  const full = variant === "booking";
  const p = `${variant}-form`;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (presetService) setValues((v) => ({ ...v, service: presetService }));
  }, [presetService]);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, full);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await sendEnquiry({ ...values, service: full ? values.service : values.service || "General Enquiry" });
      setStatus("success");
      setValues(EMPTY);
    } catch (err) {
      setStatus(err?.message === "EMAIL_NOT_CONFIGURED" ? "unconfigured" : "error");
    }
  };

  const ip = (k) => ({ id: `${p}-${k}`, name: k, value: values[k], onChange: set(k), className: `input ${errors[k] ? "input-invalid" : ""}`, "aria-invalid": Boolean(errors[k]), "data-testid": `${p}-${k}-input` });

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2" data-testid={p}>
      <Field label="Full Name *" id={`${p}-name`} error={errors.name}><input type="text" autoComplete="name" {...ip("name")} /></Field>
      <Field label="Email Address *" id={`${p}-email`} error={errors.email}><input type="email" autoComplete="email" {...ip("email")} /></Field>
      <Field label="Phone Number *" id={`${p}-phone`} error={errors.phone}><input type="tel" autoComplete="tel" {...ip("phone")} /></Field>
      <Field label={full ? "Preferred Service *" : "Service of Interest"} id={`${p}-service`} error={errors.service}>
        <select {...ip("service")}>
          <option value="">Select a service</option>
          {ALL_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </Field>
      {full && (
        <Field label="Preferred Appointment Date *" id={`${p}-date`} error={errors.date}>
          <input type="date" min={today()} {...ip("date")} />
        </Field>
      )}
      <div className={full ? "" : "md:col-span-2"}>
        <Field label={full ? "Message" : "Message *"} id={`${p}-message`} error={errors.message}>
          <textarea rows={full ? 1 : 4} placeholder={full ? "Anything we should know?" : "How can we help?"} {...ip("message")} />
        </Field>
      </div>

      <div className="md:col-span-2 flex flex-col gap-5">
        <button type="submit" disabled={status === "sending"} className="btn btn-dark w-full justify-center sm:w-auto sm:self-start" data-testid={`${p}-submit-btn`}>
          {status === "sending" && <Loader2 size={16} className="animate-spin" />}
          {full ? "Request Your Appointment" : "Send Enquiry"}
        </button>
        <p className="text-xs text-[var(--text-soft)]">
          {full ? "This is an appointment request. The salon will contact you to confirm availability." : "We usually reply within one business day."}
        </p>
        {status === "success" && (
          <div className="notice notice-success" role="status" data-testid={`${p}-success`}>
            <CheckCircle2 size={18} strokeWidth={1.5} />
            <p>{full ? "Thank you — your appointment request has been sent. Your appointment is not confirmed yet; the salon will contact you shortly to confirm." : "Thank you — your enquiry has been sent. We'll be in touch soon."}</p>
          </div>
        )}
        {(status === "error" || status === "unconfigured") && (
          <div className="notice notice-error" role="alert" data-testid={`${p}-error`}>
            <AlertCircle size={18} strokeWidth={1.5} />
            <p>
              {status === "unconfigured" ? "Online requests are not connected yet." : "Sorry, your message could not be sent."} Please call{" "}
              <a href={BUSINESS.phoneHref} className="underline">{BUSINESS.phone}</a> or email{" "}
              <a href={`mailto:${BUSINESS.email}`} className="underline">{BUSINESS.email}</a>.
            </p>
          </div>
        )}
      </div>
    </form>
  );
};
