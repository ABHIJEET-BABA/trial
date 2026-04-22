import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { toast } from "sonner";
import { CalendarIcon, Loader2, MessageCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import { useBookings } from "@/lib/useBookings";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { loadRazorpayScript } from "@/lib/razorpay";

import { TimePicker, timeSlots } from "./TimePicker";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  society: z.string().min(1, "Please select your society"),
  tower_flat: z.string().min(1, "Please enter your tower and flat number"),
  phone: z.string().regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),
  date: z.date(),
  preferred_time_slot: z.string().min(1, "Please select a time slot"),
});

type FormValues = z.infer<typeof formSchema>;

const societies = [
  "Mahagun Moderne",
  "Nimbus Hyde Park",
  "Antariksh Golf View",
  "Mahagun Mezzaria",
  "Sikka Karmic Greens"
];

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      society: "",
      tower_flat: "",
      phone: "",
      preferred_time_slot: "",
    },
  });

  const selectedDate = form.watch("date");
  const formattedDate = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";
  const { bookedSlots, loading: slotsLoading } = useBookings(formattedDate);

  const processBooking = async (values: FormValues, paymentId: string) => {
    try {
      const dateStr = format(values.date, "yyyy-MM-dd");
      
      // Save to Firestore
      if (db) {
        try {
          console.log("Attempting to save to Firestore...");
          await addDoc(collection(db as any, "bookings"), {
            ...values,
            date: dateStr,
            paymentId,
            createdAt: serverTimestamp(),
          });
          console.log("Firestore save successful");
        } catch (fsError) {
          console.error("Firestore write error:", fsError);
          throw fsError;
        }
      }
      
      // Sync to Google Sheets via the provided Script
      const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
      if (scriptUrl) {
        try {
          console.log("Syncing to Google Script...");
          const params = new URLSearchParams({
            action: 'book',
            name: values.name,
            society: values.society,
            flat: values.tower_flat,
            phone: values.phone,
            date: dateStr,
            slot: values.preferred_time_slot,
            paymentId: paymentId
          });
          
          const response = await fetch(`${scriptUrl}?${params.toString()}`);
          const scriptData = await response.json();
          
          if (scriptData.status === 'slot_taken') {
            toast.error("This slot was just taken in the spreadsheet. Please pick another one.");
            return;
          }
          console.log("Script sync successful:", scriptData);
        } catch (e) {
          console.warn("Google Script sync failed, but data might be in Firebase:", e);
        }
      } else {
        const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
        if (webhookUrl) {
          try {
            await fetch(webhookUrl, {
              method: 'POST',
              mode: 'no-cors', // keep for backward compatibility
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...values, date: dateStr, paymentId, timestamp: new Date().toISOString() })
            });
          } catch (e) {
            console.warn("Webhook sync failed:", e);
          }
        }
      }
      
      toast.success("Booking & Payment Confirmed!", {
        description: `Your ₹49 discovery is secured for ${format(values.date, "PPP")} at ${values.preferred_time_slot}. Payment ID: ${paymentId}`,
      });
      
      form.reset();
      
      // WhatsApp redirect
      const message = encodeURIComponent(`Hi, I've confirmed my ₹49 perfume trial.\nPayment ID: ${paymentId}\nName: ${values.name}\nSociety: ${values.society}\nTower/Flat: ${values.tower_flat}\nDate: ${dateStr}\nSlot: ${values.preferred_time_slot}`);
      window.open(`https://wa.me/919810988966?text=${message}`, '_blank');
      
    } catch (error) {
      console.error("Post-payment processing error:", error);
      toast.error("Payment successful but sync failed. Please screenshot this and share on WhatsApp.");
    }
  };

  async function onSubmit(values: FormValues) {
    if (bookedSlots.includes(values.preferred_time_slot)) {
      toast.error("This slot was just booked. Please select another time.");
      return;
    }

    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!razorpayKey) {
      toast.error("Razorpay Configuration Missing", {
        description: "Please set VITE_RAZORPAY_KEY_ID in your environment variables."
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        toast.error("Failed to load Payment Gateway. Please check your connection.");
        setIsSubmitting(false);
        return;
      }

      const options = {
        key: razorpayKey,
        amount: 4900, // ₹49.00
        currency: "INR",
        name: "Impact@Home",
        description: "Premium Perfume discovery ritual",
        image: "https://numy.in/cdn/shop/files/NUMY_Logomark_Black.png?v=1710502124&width=300", // Using a placeholder or brand logo if available
        handler: async function (response: any) {
          console.log("Payment successful:", response.razorpay_payment_id);
          await processBooking(values, response.razorpay_payment_id);
          setIsSubmitting(false);
        },
        modal: {
          ondismiss: function() {
            setIsSubmitting(false);
            toast.info("Booking cancelled. Payment was not completed.");
          }
        },
        prefill: {
          name: values.name,
          contact: values.phone,
        },
        notes: {
          society: values.society,
          tower_flat: values.tower_flat,
          slot: values.preferred_time_slot,
          date: format(values.date, "yyyy-MM-dd")
        },
        theme: {
          color: "#0a0a0a", // Luxury Black to match theme
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
      
    } catch (error) {
      console.error("Booking initialization error:", error);
      toast.error("Failed to start booking. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div className="group relative">
                  <Input 
                    placeholder="Name" 
                    {...field} 
                    className="h-16 rounded-2xl border-parchment bg-silk/50 px-6 font-medium text-ink placeholder:text-gray-300 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/5 transition-all" 
                  />
                </div>
              </FormControl>
              <FormMessage className="text-[10px] uppercase font-black tracking-widest text-destructive mt-2 ml-4" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="society"
          render={({ field }) => (
            <FormItem>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="h-16 rounded-2xl border-parchment bg-silk/50 px-6 font-medium text-ink focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/5 transition-all">
                    <SelectValue placeholder="Select Society" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-2xl border-parchment shadow-2xl p-2 bg-white">
                  {societies.map((society) => (
                    <SelectItem 
                      key={society} 
                      value={society} 
                      className="rounded-xl py-3 px-4 font-medium focus:bg-accent focus:text-white transition-colors cursor-pointer"
                    >
                      {society}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-[10px] uppercase font-black tracking-widest text-destructive mt-2 ml-4" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tower_flat"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input 
                  placeholder="Tower & Flat Number" 
                  {...field} 
                  className="h-16 rounded-2xl border-parchment bg-silk/50 px-6 font-medium text-ink placeholder:text-gray-300 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/5 transition-all" 
                />
              </FormControl>
              <FormMessage className="text-[10px] uppercase font-black tracking-widest text-destructive mt-2 ml-4" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <Popover>
                  <FormControl>
                    <PopoverTrigger
                      className={cn(
                         "flex h-16 w-full items-center justify-between rounded-2xl border border-parchment bg-silk/50 px-6 text-sm font-medium text-ink transition-all outline-none select-none focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/5 disabled:cursor-not-allowed disabled:opacity-50",
                        !field.value && "text-gray-300"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Discovery Date</span>
                      )}
                      <CalendarIcon className="ml-auto h-5 w-5 opacity-40 text-vibrant-blue" />
                    </PopoverTrigger>
                  </FormControl>
                  <PopoverContent className="w-auto p-0 rounded-[2.5rem] bg-white border border-parchment shadow-2xl" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date < new Date() || date < new Date("1900-01-01")
                      }
                      initialFocus
                      className="rounded-2xl"
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferred_time_slot"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormControl>
                  <div className="relative">
                    <TimePicker
                      value={field.value}
                      onChange={field.onChange}
                      bookedSlots={bookedSlots}
                      disabled={!selectedDate || slotsLoading}
                    />
                    {slotsLoading && (
                      <div className="absolute right-10 top-1/2 -translate-y-1/2">
                        <Loader2 className="h-4 w-4 animate-spin text-accent" />
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input 
                  placeholder="WhatsApp Mobile Number" 
                  {...field} 
                  className="h-16 rounded-2xl border-parchment bg-silk/50 px-6 font-medium text-ink placeholder:text-gray-300 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/5 transition-all" 
                />
              </FormControl>
              <FormMessage className="text-[10px] uppercase font-black tracking-widest text-destructive mt-2 ml-4" />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full h-20 bg-ink hover:bg-black text-white rounded-[2rem] text-xl font-display font-black shadow-2xl shadow-ink/20 transition-all active:scale-[0.98] group mt-4 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          {isSubmitting ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <div className="flex items-center justify-center gap-3">
              <MessageCircle className="w-6 h-6 text-accent" />
              <span className="uppercase tracking-tighter">Confirm ₹49 Ritual</span>
            </div>
          )}
        </Button>
      </form>
    </Form>
  );
}
