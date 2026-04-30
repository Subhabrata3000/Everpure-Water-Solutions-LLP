import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Phone, MapPin, Building2, MessageSquareText, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useForm as useFormspree, ValidationError } from "@formspree/react";
import { z } from "zod";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ─── Zod Validation Schema ───────────────────────────────────────────────────
const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name is too long")
    .regex(/^[a-zA-Z\s.''-]+$/, "Name can only contain letters, spaces, and basic punctuation"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long")
    .regex(/^[+]?[\d\s\-()]{10,15}$/, "Enter a valid phone number"),
  email: z
    .string()
    .email("Enter a valid email address"),
  business: z
    .string()
    .min(1, "Please select a business type"),
  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(120, "Location is too long"),
  description: z
    .string()
    .max(1000, "Description is too long")
    .optional()
    .or(z.literal("")),
});

type ContactFormData = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

const businessTypes = [
  "Hotel & Hospitality",
  "Corporate Office",
  "Event & Wedding",
  "Restaurant & Café",
  "Retail & Distribution",
  "Residential Community",
  "Individual / Personal",
  "Other",
];

// ─── Animated Input Wrapper ──────────────────────────────────────────────────
function FormField({
  icon: Icon,
  label,
  error,
  children,
  index,
}: {
  icon: React.ElementType;
  label: string;
  error?: string;
  children: React.ReactNode;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <label className="flex items-center gap-2 text-sm font-medium text-white/60 mb-2">
        <Icon className="w-3.5 h-3.5 text-cyan-400/70" />
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5 mt-1.5 text-xs text-red-400"
          >
            <AlertCircle className="w-3 h-3 shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Shared input class builder ──────────────────────────────────────────────
const inputBase = (hasError: boolean) =>
  `w-full h-12 px-4 rounded-xl text-white text-sm sm:text-base placeholder:text-white/20
   bg-white/[0.03] border transition-all duration-300
   focus:outline-none focus:ring-1 ${
     hasError
       ? "border-red-500/50 focus:border-red-400 focus:ring-red-400/20 focus:shadow-[0_0_20px_rgba(239,68,68,0.1)]"
       : "border-white/[0.08] focus:border-cyan-400/60 focus:ring-cyan-400/20 focus:shadow-[0_0_24px_rgba(0,212,255,0.12)]"
   }`;

// ─── Main Component ──────────────────────────────────────────────────────────
export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    business: "",
    location: "",
    description: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Set<keyof ContactFormData>>(new Set());

  const [formspreeState, submitToFormspree] = useFormspree(
    import.meta.env.VITE_FORMSPREE_ID || "xlgzeljq"
  );

  // ── Focus first input on open ──────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 400);
    }
  }, [isOpen]);

  // ── Close on Escape ────────────────────────────────────────────────────────
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // ── Auto-close on success ──────────────────────────────────────────────────
  useEffect(() => {
    if (formspreeState.succeeded) {
      const t = setTimeout(() => {
        setFormData({ name: "", phone: "", email: "", business: "", location: "", description: "" });
        setFieldErrors({});
        setTouched(new Set());
        onClose();
      }, 3500);
      return () => clearTimeout(t);
    }
  }, [formspreeState.succeeded, onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  // ── Validate single field (on blur) ────────────────────────────────────────
  const validateField = (name: keyof ContactFormData, value: string) => {
    const result = contactSchema.shape[name].safeParse(value);
    setFieldErrors((prev) => ({
      ...prev,
      [name]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error while typing if previously touched
    if (touched.has(name as keyof ContactFormData) && fieldErrors[name as keyof ContactFormData]) {
      validateField(name as keyof ContactFormData, value);
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => new Set(prev).add(name as keyof ContactFormData));
    validateField(name as keyof ContactFormData, value);
  };

  // ── Submit with full validation ────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Mark all fields touched
    const allKeys = Object.keys(formData) as (keyof ContactFormData)[];
    setTouched(new Set(allKeys));

    // Full schema validation
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const errors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ContactFormData;
        if (!errors[field]) errors[field] = issue.message;
      });
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    // Submit to Formspree
    await submitToFormspree(e);
  };

  // ── Count valid fields for progress indicator ──────────────────────────────
  const requiredFields: (keyof ContactFormData)[] = ["name", "phone", "email", "business", "location"];
  const filledCount = requiredFields.filter((k) => {
    const val = formData[k];
    return val && val.length > 0 && contactSchema.shape[k].safeParse(val).success;
  }).length;
  const progress = (filledCount / requiredFields.length) * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          onClick={handleOverlayClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl
              border border-white/[0.08]
              bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-3xl
              shadow-[0_40px_100px_rgba(0,0,0,0.7),0_0_80px_rgba(0,212,255,0.06)]
              p-6 sm:p-8 md:p-10"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(0,212,255,0.2) transparent",
            }}
          >
            {/* ── Progress bar ── */}
            {!formspreeState.succeeded && (
              <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            )}

            {/* ── Close button ── */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full
                border border-white/10 bg-white/[0.03]
                flex items-center justify-center
                text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20
                transition-all duration-300 z-10 group"
              aria-label="Close modal"
            >
              <X className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
            </button>

            {/* ── Header ── */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-7 sm:mb-8"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/15 flex items-center justify-center">
                  <Send className="w-4.5 h-4.5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    Get in Touch
                  </h3>
                  <p className="text-xs text-white/35 font-medium tracking-wide">
                    BUSINESS INQUIRY
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/45 leading-relaxed">
                Tell us about your needs — our team will craft the perfect hydration solution for your business.
              </p>
            </motion.div>

            {/* ── Success State ── */}
            {formspreeState.succeeded ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center py-14 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 12 }}
                  className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-400/25
                    flex items-center justify-center mb-6 relative"
                >
                  <div className="absolute inset-0 rounded-full bg-emerald-400/10 animate-ping" />
                  <CheckCircle2 className="w-9 h-9 text-emerald-400 relative z-10" />
                </motion.div>
                <h4 className="text-xl font-bold text-white mb-2">Message Sent Successfully!</h4>
                <p className="text-sm text-white/45 max-w-xs">
                  Thank you for reaching out. Our team will contact you within 24 hours.
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs text-white/25">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Closing automatically...
                </div>
              </motion.div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
                {/* Name */}
                <FormField icon={User} label="Full Name" error={fieldErrors.name} index={0}>
                  <input
                    ref={firstInputRef}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Rahul Sharma"
                    autoComplete="name"
                    className={inputBase(!!fieldErrors.name)}
                  />
                  <ValidationError prefix="Name" field="name" errors={formspreeState.errors} className="mt-1 text-xs text-red-400" />
                </FormField>

                {/* Phone + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField icon={Phone} label="Phone Number" error={fieldErrors.phone} index={1}>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      className={inputBase(!!fieldErrors.phone)}
                    />
                    <ValidationError prefix="Phone" field="phone" errors={formspreeState.errors} className="mt-1 text-xs text-red-400" />
                  </FormField>

                  <FormField icon={MessageSquareText} label="Email Address" error={fieldErrors.email} index={2}>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@company.com"
                      autoComplete="email"
                      className={inputBase(!!fieldErrors.email)}
                    />
                    <ValidationError prefix="Email" field="email" errors={formspreeState.errors} className="mt-1 text-xs text-red-400" />
                  </FormField>
                </div>

                {/* Business + Location row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField icon={Building2} label="Business Type" error={fieldErrors.business} index={3}>
                    <select
                      name="business"
                      value={formData.business}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`${inputBase(!!fieldErrors.business)} appearance-none cursor-pointer
                        [&>option]:bg-[#0a1628] [&>option]:text-white`}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 14px center",
                      }}
                    >
                      <option value="" disabled>
                        Select type
                      </option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ValidationError prefix="Business" field="business" errors={formspreeState.errors} className="mt-1 text-xs text-red-400" />
                  </FormField>

                  <FormField icon={MapPin} label="Location" error={fieldErrors.location} index={4}>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="City, State"
                      autoComplete="address-level2"
                      className={inputBase(!!fieldErrors.location)}
                    />
                    <ValidationError prefix="Location" field="location" errors={formspreeState.errors} className="mt-1 text-xs text-red-400" />
                  </FormField>
                </div>

                {/* Description */}
                <FormField icon={MessageSquareText} label="Tell us more (optional)" error={fieldErrors.description} index={5}>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={3}
                    placeholder="Describe your requirements, expected volume, timeline..."
                    className={`${inputBase(!!fieldErrors.description)} h-auto py-3 resize-none`}
                  />
                  <ValidationError prefix="Description" field="description" errors={formspreeState.errors} className="mt-1 text-xs text-red-400" />
                </FormField>

                {/* Divider */}
                <div className="pt-1">
                  <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={formspreeState.submitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-13 sm:h-14 rounded-xl font-semibold text-sm sm:text-base tracking-wide
                    bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 bg-[length:200%_100%]
                    text-white shadow-[0_8px_32px_rgba(0,212,255,0.2)]
                    hover:bg-[position:100%_0] hover:shadow-[0_12px_44px_rgba(0,212,255,0.3)]
                    disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none
                    transition-all duration-500 ease-out
                    min-h-[48px] flex items-center justify-center gap-2 relative overflow-hidden group"
                >
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent
                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />

                  {formspreeState.submitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 relative z-10" />
                      <span className="relative z-10">Send Message</span>
                    </>
                  )}
                </motion.button>

                {/* Footer note */}
                <p className="text-[10px] sm:text-[11px] text-center text-white/25 leading-relaxed">
                  By submitting, you agree to be contacted by Everpure Water Solutions.
                  <br className="hidden sm:block" /> We respect your privacy and never share your data.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
