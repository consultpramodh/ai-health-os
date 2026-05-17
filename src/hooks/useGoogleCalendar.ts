import { useState, useEffect, useCallback } from "react";
import { useFirebase } from "../components/FirebaseProvider";

export interface CalendarEvent {
  id: string;
  summary: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
  description?: string;
  location?: string;
}

export function useGoogleCalendar() {
  const { accessToken } = useFirebase();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    setError(null);
    try {
      const now = new Date().toISOString();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const res = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${now}&timeMax=${endOfDay.toISOString()}&singleEvents=true&orderBy=startTime`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        throw new Error("Failed to fetch events");
      }
      
      const data = await res.json();
      setEvents(data.items || []);
    } catch (err: any) {
      setError(err.message);
      console.error("Calendar fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  const addEvent = async (event: Partial<CalendarEvent>) => {
    if (!accessToken) return;
    try {
      const res = await fetch(
        'https://www.googleapis.com/calendar/v3/calendars/primary/events',
        {
          method: 'POST',
          headers: { 
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(event)
        }
      );
      if (!res.ok) throw new Error("Failed to add event");
      fetchEvents();
    } catch (err) {
      console.error("Calendar add error:", err);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchEvents();
    }
  }, [accessToken, fetchEvents]);

  return { events, loading, error, fetchEvents, addEvent };
}
