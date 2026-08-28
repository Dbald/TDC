import { useState } from "react";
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
  const { toast } = useToast();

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
      await apiRequest("POST", "/api/contact", formData);
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setFormData(EMPTY);
    } catch {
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/50">
            Name
          </label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border-white/15 bg-white/5"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/50">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border-white/15 bg-white/5"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/50">
          What's this about?
        </label>
        <Select
          value={formData.subject}
          onValueChange={(value) =>
            setFormData((prev) => ({ ...prev, subject: value }))
          }
          required
        >
          <SelectTrigger id="subject" className="border-white/15 bg-white/5">
            <SelectValue placeholder="Select a topic" />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/50">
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
          className="border-white/15 bg-white/5 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#ffde59] px-7 py-3.5 font-heading font-semibold text-black transition-colors duration-300 hover:bg-[#ffe98a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
};

export default ContactForm;
