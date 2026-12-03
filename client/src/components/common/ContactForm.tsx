import { useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { feedback } from "@/lib/feedback";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/** Paper fields: ink outline, a flag focus ring, no rounding. */
const FIELD =
  "h-12 rounded-none border-2 border-ink bg-paper text-base text-ink placeholder:text-ink/40 focus-visible:ring-flag focus-visible:ring-offset-0";

const EMPTY: FormData = { name: "", email: "", subject: "", message: "" };

/** Subject values the server maps to labels in `/api/contact`. */
const SUBJECTS = [
  { value: "project", label: "Project collaboration" },
  { value: "consulting", label: "Consulting services" },
  { value: "speaking", label: "Speaking or workshop" },
  { value: "other", label: "Something else" },
];

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();
  const shake = useAnimationControls();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const company = (e.currentTarget as HTMLFormElement).elements.namedItem("company") as HTMLInputElement | null;
      const res = await apiRequest("POST", "/api/contact", { ...formData, company: company?.value ?? "" });
      // A static host answers unknown paths with the homepage and a 200; only
      // the API's JSON reply counts as sent
      if (!res.headers.get("content-type")?.includes("application/json")) {
        throw new Error("The contact API did not answer");
      }
      feedback("success");
      setSent(true);
      window.setTimeout(() => setSent(false), 2600);
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setFormData(EMPTY);
    } catch {
      feedback("error");
      void shake.start({ x: [0, -10, 9, -6, 4, 0], transition: { duration: 0.45 } });
      toast({
        title: "Message failed to send",
        description: "Something went wrong. Please try again, or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form onSubmit={handleSubmit} animate={shake} className="relative space-y-5">
      {/* Sent: a stamp lands on the paper */}
      {sent && (
        <span
          className="poster pointer-events-none absolute right-2 top-0 z-10 border-[3px] border-flag px-3 py-2 text-4xl text-flag [animation:stamp_0.4s_cubic-bezier(0.3,0.7,0.4,1.3)_both]"
          aria-hidden="true"
        >
          Sent!
        </span>
      )}
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label mb-2 block text-[11px] text-ink/60">
            Name
          </label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor="email" className="label mb-2 block text-[11px] text-ink/60">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={FIELD}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="label mb-2 block text-[11px] text-ink/60">
          What's this about?
        </label>
        <Select
          value={formData.subject}
          onValueChange={(value) =>
            setFormData((prev) => ({ ...prev, subject: value }))
          }
          required
        >
          <SelectTrigger id="subject" className={FIELD}>
            <SelectValue placeholder="Select a topic" />
          </SelectTrigger>
          <SelectContent className="rounded-none border-2 border-ink bg-paper text-ink">
            {SUBJECTS.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label htmlFor="message" className="label mb-2 block text-[11px] text-ink/60">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          placeholder="What are you building, and what would you need from me?"
          className={`${FIELD} h-auto resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="press w-full border-2 border-ink bg-flag px-7 py-4 text-lg font-bold text-paper hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </motion.form>
  );
};

export default ContactForm;
