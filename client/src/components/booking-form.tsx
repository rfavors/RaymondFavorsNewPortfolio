import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBookingSchema } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const bookingFormSchema = insertBookingSchema.extend({
  preferredDate: z.string().min(1, "Please select a date and time"),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

interface BookingFormProps {
  onClose: () => void;
}

export default function BookingForm({ onClose }: BookingFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      preferredDate: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const bookingData = {
        ...data,
        preferredDate: new Date(data.preferredDate),
      };
      return apiRequest("/api/bookings", "POST", bookingData);
    },
    onSuccess: () => {
      toast({
        title: "Consultation Booked!",
        description: "Your consultation has been scheduled and added to the calendar. You'll receive a confirmation email shortly.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      onClose();
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  // Generate time slots for the next 30 days (business hours)
  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    
    for (let day = 1; day <= 30; day++) {
      const date = new Date(now);
      date.setDate(now.getDate() + day);
      
      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) continue;
      
      // Business hours: 9 AM to 6 PM EST
      for (let hour = 9; hour <= 17; hour++) {
        const timeSlot = new Date(date);
        timeSlot.setHours(hour, 0, 0, 0);
        
        slots.push({
          value: timeSlot.toISOString(),
          label: timeSlot.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            timeZoneName: 'short'
          })
        });
      }
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  return (
    <motion.div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-deep-black border border-neon-cyan/30 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Book Your <span className="neon-cyan">AI Consultation</span>
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name *
              </label>
              <input
                {...form.register("name")}
                className="w-full px-4 py-3 bg-dark-charcoal border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none transition-colors"
                placeholder="Your full name"
              />
              {form.formState.errors.name && (
                <p className="text-red-400 text-sm mt-1">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                {...form.register("email")}
                type="email"
                className="w-full px-4 py-3 bg-dark-charcoal border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
              {form.formState.errors.email && (
                <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                {...form.register("phone")}
                type="tel"
                className="w-full px-4 py-3 bg-dark-charcoal border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none transition-colors"
                placeholder="(555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Company
              </label>
              <input
                {...form.register("company")}
                className="w-full px-4 py-3 bg-dark-charcoal border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none transition-colors"
                placeholder="Your company name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Preferred Date & Time *
            </label>
            <select
              {...form.register("preferredDate")}
              className="w-full px-4 py-3 bg-dark-charcoal border border-gray-600 rounded-xl text-white focus:border-neon-cyan focus:outline-none transition-colors"
            >
              <option value="">Select a date and time</option>
              {timeSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
            {form.formState.errors.preferredDate && (
              <p className="text-red-400 text-sm mt-1">{form.formState.errors.preferredDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Message
            </label>
            <textarea
              {...form.register("message")}
              rows={4}
              className="w-full px-4 py-3 bg-dark-charcoal border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none transition-colors resize-none"
              placeholder="Tell us about your business challenges and goals..."
            />
          </div>

          <div className="flex gap-4">
            <motion.button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-600 text-gray-300 rounded-xl hover:border-gray-500 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            
            <motion.button
              type="submit"
              disabled={bookingMutation.isPending}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {bookingMutation.isPending ? (
                <div className="flex items-center justify-center">
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Booking...
                </div>
              ) : (
                "Schedule Consultation"
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}