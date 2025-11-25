import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Mail, Calendar, MapPin } from "lucide-react";
import { FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, subject: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest("POST", "/api/contact", formData);

      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
        variant: "default",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast({
        title: "Message failed to send",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative bg-[#121212]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="font-mono text-[#ffde59] mb-4 tracking-wider">
              Get in Touch
            </h4>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something <span className="gradient-text">Amazing</span>
            </h2>

            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Whether you're looking to book a speaking engagement, explore a potential 
              collaboration, or just want to chat about immersive technology, I'd love 
              to hear from you.
            </p>

            <div className="space-y-6 mb-8">
              <motion.div
                className="flex items-start space-x-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="bg-[#ffde59]/10 p-3 rounded-lg">
                  <Mail className="text-[#ffde59] h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold mb-1">Email</h3>
                  <a
                    href="mailto:itsdevincicode@gmail.com"
                    className="text-white/70 hover:text-white transition-colors duration-300"
                  >
                    hello@thedevincicode.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start space-x-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="bg-[#00FFFF]/10 p-3 rounded-lg">
                  <Calendar className="text-[#00FFFF] h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold mb-1">
                    Schedule a Call
                  </h3>
                  <a
                    href="https://calendly.com/itsdevinci/meeting"
                    className="text-white/70 hover:text-white transition-colors duration-300"
                  >
                    Book a 30-minute consultation
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start space-x-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="bg-[#39FF14]/10 p-3 rounded-lg">
                  <MapPin className="text-[#39FF14] h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold mb-1">Location</h3>
                  <p className="text-white/70">
                    Los Angeles, CA (Available for remote and in-person engagements)
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="flex space-x-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <a
                href="https://www.linkedin.com/in/itsdevinci/"
                className="bg-white/5 p-3 rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                <FaLinkedin className="text-white text-xl" />
              </a>

              <a
                href="https://github.com/Dbald/"
                className="bg-white/5 p-3 rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                <FaGithub className="text-white text-xl" />
              </a>

              <a
                href="https://www.youtube.com/@thedevincicode"
                className="bg-white/5 p-3 rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                <FaYoutube className="text-white text-xl" />
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE — FLOATING IMAGE + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative max-w-md mx-auto">

              {/* Glow */}
              <motion.div
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#ffde59]/10 via-[#B026FF]/25 to-[#00FFFF]/10 blur-3xl"
                animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating card */}
              <motion.div
                className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-[0_0_60px_rgba(0,0,0,0.7)]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.03, rotate: -1 }}
              >
                <img
                  src="https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764046484/IMG_8042_akyok5.jpg"
                  alt="Creating a digital twin experience"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#ffde59]" />
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/80">
                      Digital Twin Creation · NERSC
                    </span>
                  </div>

                  <p className="text-sm text-white/80 max-w-xs">
                    Booking talks, workshops, and panels on WebXR, immersive storytelling, and creative tech.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* CTAs while form is disabled */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                className="flex-1 bg-[#ffde59] text-black font-heading font-medium py-6 hover:bg-[#ffde59]/90 transition-all duration-300"
              >
                <a href="mailto:itsdevincicode@gmail.com">Email Devin</a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="flex-1 border-white/30 text-white font-heading font-medium py-6 hover:bg-white/10 transition-all duration-300"
              >
                <a
                  href="https://calendly.com/itsdevinci/meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book on Calendly
                </a>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
