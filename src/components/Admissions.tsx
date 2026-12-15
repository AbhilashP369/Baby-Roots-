import { useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ClipboardList, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/motion';

interface FormValues {
  parentName: string;
  phone: string;
  childAge: string;
  branch: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  childAge?: string;
  branch?: string;
}

const INITIAL_VALUES: FormValues = {
  parentName: '',
  phone: '',
  childAge: '',
  branch: '',
  message: '',
};

const CHILD_AGE_OPTIONS = [
  '6–12 months',
  '1–2 years',
  '2–3 years',
  '3+ years',
] as const;

const BRANCH_OPTIONS = ['Talap', 'Onden Paramp'] as const;

export function Admissions() {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.1);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.parentName.trim()) {
      nextErrors.parentName = 'Please enter your name.';
    }
    const cleanedPhone = data.phone.replace(/[\s\-()]/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter a phone number.';
    } else if (!/^\+?\d{8,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (8–15 digits).';
    }
    if (!data.childAge) {
      nextErrors.childAge = "Please select your child's age group.";
    }
    if (!data.branch) {
      nextErrors.branch = 'Please choose a branch.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // TODO: Connect this admissions enquiry submission to an email or form service (e.g., Formspree, Web3Forms, or a custom API endpoint).
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      ref={sectionRef}
      id="admissions"
      aria-labelledby="admissions-heading"
      className="relative overflow-hidden bg-gradient-to-b from-teal-50/75 via-[#FAF5EC] to-blush-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-soft-dots pointer-events-none absolute inset-0 opacity-65"
      />
      <ScrollBgMotifs targetRef={sectionRef} variant="teal" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left column: Admissions info */}
          <motion.div variants={fadeUp} className="lg:col-span-5">
            <SectionEyebrow label="Admissions" />
            <h2
              id="admissions-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
            >
              Join our warm community
            </h2>

            <div className="mt-6 rounded-3xl border border-teal-200/80 bg-teal-50 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <ClipboardList className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink">Admission checklist</h3>
              </div>

              <ul className="mt-5 space-y-3 text-base text-ink-muted">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600"
                  />
                  <span>
                    <strong className="font-semibold text-ink">Age:</strong>{' '}
                    {SITE_CONFIG.admissions.ageRequirement}
                  </span>
                </li>
                <li className="pt-2 font-semibold text-ink">What to bring:</li>
                {SITE_CONFIG.admissions.whatToBring.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 pl-1">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right column: Enquiry form */}
          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-teal-200/80 bg-cream/95 p-6 shadow-sm backdrop-blur-xs sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold text-ink">Send an enquiry</h3>
            <p className="mt-1.5 text-base text-ink-muted">
              Share your details and preferred branch, and we will be happy to welcome your family.
            </p>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-teal-300 bg-teal-50 p-4 text-ink"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Thank you for your enquiry.</p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    Your details have been recorded locally. Please call or message us on WhatsApp
                    if you would like to schedule a visit right away.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor="parent-name" className="block text-sm font-semibold text-ink">
                  Parent name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="parent-name"
                  name="parentName"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.parentName}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, parentName: e.target.value }));
                    if (errors.parentName) {
                      setErrors((prev) => ({ ...prev, parentName: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.parentName)}
                  aria-describedby={errors.parentName ? 'parent-name-error' : undefined}
                  placeholder="Your full name"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-teal-200 bg-cream px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                />
                {errors.parentName && (
                  <p id="parent-name-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                    {errors.parentName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="parent-phone" className="block text-sm font-semibold text-ink">
                  Phone <span aria-hidden="true">*</span>
                </label>
                <input
                  id="parent-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'parent-phone-error' : undefined}
                  placeholder="e.g. +91 98765 43210"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-teal-200 bg-cream px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                />
                {errors.phone && (
                  <p id="parent-phone-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="child-age" className="block text-sm font-semibold text-ink">
                    Child&apos;s age <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="child-age"
                    name="childAge"
                    required
                    value={values.childAge}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, childAge: e.target.value }));
                      if (errors.childAge) {
                        setErrors((prev) => ({ ...prev, childAge: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.childAge)}
                    aria-describedby={errors.childAge ? 'child-age-error' : undefined}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-teal-200 bg-cream px-4 py-2.5 text-base text-ink"
                  >
                    <option value="">Select age group</option>
                    {CHILD_AGE_OPTIONS.map((age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    ))}
                  </select>
                  {errors.childAge && (
                    <p id="child-age-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                      {errors.childAge}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="preferred-branch" className="block text-sm font-semibold text-ink">
                    Branch <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="preferred-branch"
                    name="branch"
                    required
                    value={values.branch}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, branch: e.target.value }));
                      if (errors.branch) {
                        setErrors((prev) => ({ ...prev, branch: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.branch)}
                    aria-describedby={errors.branch ? 'branch-error' : undefined}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-teal-200 bg-cream px-4 py-2.5 text-base text-ink"
                  >
                    <option value="">Select branch</option>
                    {BRANCH_OPTIONS.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                  {errors.branch && (
                    <p id="branch-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                      {errors.branch}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block text-sm font-semibold text-ink">
                  Message <span className="font-normal text-ink-muted">(optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Any questions or preferred time to visit?"
                  className="mt-1.5 w-full rounded-xl border border-teal-200 bg-cream px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-pink-500 px-7 py-3 text-base font-bold text-ink shadow-xs transition-colors hover:bg-pink-400 sm:w-auto"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Submit enquiry</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
