import * as React from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { motion } from "motion/react";

import { buttonVariants } from "@/components/ui/button";

interface TimePickerProps {
  value?: string;
  onChange: (value: string) => void;
  bookedSlots: string[];
  disabled?: boolean;
  className?: string;
}

export const timeSlots = [
  "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM",
  "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM",
  "06:00 PM"
];

export const TimePicker = React.forwardRef<HTMLButtonElement, TimePickerProps>(
  ({ value, onChange, bookedSlots, disabled, className, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const clockRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    // Helper to calculate clock angle from time string
    const getAngle = (timeStr: string) => {
      if (!timeStr) return 0;
      const [time, period] = timeStr.split(" ");
      const [hourStr, minuteStr] = time.split(":");
      let hour = parseInt(hourStr);
      const minute = parseInt(minuteStr);
      
      if (period === "PM" && hour !== 12) hour += 12;
      if (period === "AM" && hour === 12) hour = 0;
      
      // Calculate total degrees (30 deg per hour, 0.5 deg per minute)
      return (hour % 12) * 30 + (minute / 60) * 30;
    };

    const handleTimeChange = (clientX: number, clientY: number) => {
      if (!clockRef.current) return;
      
      const rect = clockRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const x = clientX - centerX;
      const y = clientY - centerY;
      
      // Calculate angle in degrees (0 deg is top)
      let angle = (Math.atan2(y, x) * 180) / Math.PI + 90;
      if (angle < 0) angle += 360;
      
      // Map angle to time
      let totalMinutes = Math.round(angle * 2);
      let hours = Math.floor(totalMinutes / 60);
      let min = totalMinutes % 60;
      
      if (hours === 0) hours = 12;
      
      let period: "AM" | "PM" = "PM";
      if (angle >= 300 && angle < 360) {
        period = "AM";
      } else if (angle >= 0 && angle <= 180) {
        period = "PM";
      } else {
        if (angle > 180 && angle < 240) {
          hours = 6; min = 0; period = "PM";
        } else {
          hours = 10; min = 0; period = "AM";
        }
      }
      
      const newTime = `${hours.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')} ${period}`;
      
      // Allow exact match OR proximity block for booked slots
      const isActuallyBooked = bookedSlots.some(s => {
        // Simple string match or 15-min buffer logic
        return s === newTime;
      });

      onChange(newTime);
    };

    const isSlotBooked = (timeStr: string) => bookedSlots.includes(timeStr);

    // Dynamic conflict check for the clock hand
    const hasConflict = value && bookedSlots.some(s => {
      const bookedAngle = getAngle(s);
      const currentAngle = getAngle(value);
      // If within 15 mins (7.5 degrees) of a booked slot
      return Math.abs(bookedAngle - currentAngle) < 7.5;
    });

    const onMouseDown = (e: React.MouseEvent) => {
      setIsDragging(true);
      handleTimeChange(e.clientX, e.clientY);
    };

    const onMouseMove = (e: React.MouseEvent) => {
      if (isDragging) {
        handleTimeChange(e.clientX, e.clientY);
      }
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    // Global listeners for dragging outside the component
    React.useEffect(() => {
      if (isDragging) {
        const handleGlobalMouseMove = (e: MouseEvent) => handleTimeChange(e.clientX, e.clientY);
        const handleGlobalMouseUp = () => setIsDragging(false);
        
        window.addEventListener("mousemove", handleGlobalMouseMove);
        window.addEventListener("mouseup", handleGlobalMouseUp);
        
        return () => {
          window.removeEventListener("mousemove", handleGlobalMouseMove);
          window.removeEventListener("mouseup", handleGlobalMouseUp);
        };
      }
    }, [isDragging]);

    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          ref={ref}
          disabled={disabled}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-16 w-full justify-between rounded-2xl border-parchment bg-silk/50 px-6 font-medium text-ink transition-all hover:bg-white focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/5",
            !value && "text-gray-300",
            className
          )}
          {...props}
        >
          <span className="truncate">{value || "Select Time Slot"}</span>
          <Clock className="ml-2 h-5 w-5 opacity-40 text-vibrant-orange shrink-0" />
        </PopoverTrigger>
        <PopoverContent className="w-80 p-6 rounded-[2.5rem] shadow-2xl border border-parchment bg-white" align="start">
          <div className="space-y-6">
            <div className="text-center">
              <h4 className="font-display font-black text-ink text-xl uppercase tracking-tighter">Set Ritual Time</h4>
              <p className="text-[10px] text-accent font-bold uppercase tracking-widest">
                {hasConflict ? "⚠️ Slot Taken" : "Tap or drag the needle to set"}
              </p>
            </div>

            <div 
              ref={clockRef}
              onMouseDown={onMouseDown}
              className="relative w-64 h-64 mx-auto bg-silk rounded-full border-4 border-parchment flex items-center justify-center cursor-crosshair group touch-none"
            >
              {/* Inner Glow Decorative */}
              <div className="absolute inset-4 rounded-full border border-dashed border-sand" />
              
              {/* Clock Face Numbers/Indicators */}
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "absolute w-1 h-3 rounded-full transition-colors",
                    (i + 1 >= 10 || i + 1 <= 6) ? "bg-sand" : "bg-parchment"
                  )}
                  style={{
                    transform: `rotate(${i * 30}deg) translateY(-110px)`,
                  }}
                />
              ))}

              {/* Booked Slot Indicators (Red Markers on Clock) */}
              {bookedSlots.map((slot, i) => {
                const angle = getAngle(slot);
                return (
                  <div
                    key={`booked-${i}`}
                    className="absolute w-2 h-2 bg-destructive rounded-full z-10 border border-white"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-110px)`,
                    }}
                  />
                );
              })}

              {/* Hour Labels */}
              {[12, 1, 2, 3, 4, 5, 6, 10, 11].map((hour) => {
                const angle = (hour % 12) * 30;
                const isSelected = value?.startsWith(`${hour.toString().padStart(2, '0')}:`);
                return (
                  <div
                    key={hour}
                    className={cn(
                      "absolute w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all",
                      isSelected ? "text-accent scale-125" : "text-gray-300"
                    )}
                    style={{
                      transform: `rotate(${angle}deg) translateY(-85px) rotate(-${angle}deg)`,
                    }}
                  >
                    {hour}
                  </div>
                );
              })}

              {/* Dynamic Center Pivot */}
              <div className={cn(
                "w-4 h-4 rounded-full shadow-lg z-30 border-2 border-white transition-colors",
                hasConflict ? "bg-destructive" : "bg-accent"
              )} />
              
              {/* Draggable Clock Hand (The "Needle") */}
              {value && (
                <motion.div 
                  initial={false}
                  animate={{ rotate: getAngle(value) }}
                  className={cn(
                    "absolute w-1.5 h-28 rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2 shadow-xl z-20 transition-colors",
                    hasConflict ? "bg-destructive" : "bg-ink"
                  )}
                >
                  <div className={cn(
                    "absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 shadow-lg transition-colors",
                    hasConflict ? "bg-white border-destructive" : "bg-accent border-ink"
                  )} />
                </motion.div>
              )}
              
              {/* Highlight Area (10AM - 6PM) */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none opacity-[0.05]">
                <circle
                  cx="50%"
                  cy="50%"
                  r="110"
                  fill="none"
                  stroke="#C5A059"
                  strokeWidth="20"
                  strokeDasharray={`${(240/360) * 691} 691`}
                  strokeDashoffset={`${-(300/360) * 691}`}
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between px-2">
               <div className="text-center">
                 <p className="text-[10px] font-black uppercase text-gray-400">Selected</p>
                 <p className={cn(
                   "text-lg font-display font-black",
                   hasConflict ? "text-destructive line-through" : "text-accent"
                 )}>{value || "--:--"}</p>
               </div>
               <Button 
                onClick={() => {
                  if (!hasConflict) setIsOpen(false);
                }}
                disabled={hasConflict || !value}
                className={cn(
                  "h-10 px-6 rounded-xl font-bold uppercase text-[10px] tracking-widest transition-all",
                  hasConflict 
                    ? "bg-silk text-gray-400 cursor-not-allowed" 
                    : "bg-ink hover:bg-black text-white"
                )}
               >
                 {hasConflict ? "Slot Taken" : "Confirm Slot"}
               </Button>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-4 border-t border-parchment">
              {["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"].map((slot) => {
                const booked = isSlotBooked(slot);
                return (
                  <button
                    key={slot}
                    disabled={booked}
                    onClick={() => !booked && onChange(slot)}
                    className={cn(
                      "py-2 rounded-lg text-[9px] font-black border transition-all uppercase tracking-tighter",
                      value === slot 
                        ? "bg-accent text-white border-accent" 
                        : booked
                          ? "bg-silk text-gray-200 border-parchment cursor-not-allowed line-through"
                          : "bg-white text-gray-400 border-parchment hover:border-accent hover:text-accent"
                    )}
                  >
                    {slot.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }
);

TimePicker.displayName = "TimePicker";
