import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  where, 
  onSnapshot,
  Timestamp,
  getDocs
} from "firebase/firestore";
import { db } from "./firebase";
import { format } from "date-fns";

export function useBookings(selectedDate: string) {
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If db is not initialized yet or no date selected, skip
    if (!db || !selectedDate) return;

    setLoading(true);
    const q = query(
      collection(db as any, "bookings"),
      where("date", "==", selectedDate)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fbSlots = snapshot.docs.map(doc => doc.data().preferred_time_slot);
      
      // If script is provided, we fetch from it too
      const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
      if (scriptUrl) {
        fetch(`${scriptUrl}?action=checkSlots&date=${selectedDate}`)
          .then(res => res.json())
          .then(data => {
            if (data.status === 'ok') {
              const scriptSlots = data.bookedSlots || [];
              setBookedSlots(Array.from(new Set([...fbSlots, ...scriptSlots])));
            } else {
              setBookedSlots(fbSlots);
            }
            setLoading(false);
          })
          .catch(e => {
            console.warn("Google Script fetch failed, falling back to Firebase only:", e);
            setBookedSlots(fbSlots);
            setLoading(false);
          });
      } else {
        setBookedSlots(fbSlots);
        setLoading(false);
      }
    }, (error) => {
      console.error("Error fetching bookings:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [selectedDate]);

  return { bookedSlots, loading };
}
