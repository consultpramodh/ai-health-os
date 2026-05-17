import { useEffect, useState } from 'react';
import { useFirebase } from '../components/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';

export function useNotifications() {
  const { user } = useFirebase();
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    }
    return 'denied' as NotificationPermission;
  };

  const showNotification = (title: string, body: string) => {
    if (permission === 'granted') {
      new Notification(title, { body, icon: '/favicon.ico' });
    } else {
      console.log('Notification simulated (permission not granted):', title, body);
    }
  };

  const updatePreferences = async (prefs: { meals: boolean, workouts: boolean, reminders: boolean }) => {
    if (!user) return;
    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, path), { notificationPreferences: prefs });
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, path);
    }
  };

  return {
    permission,
    requestPermission,
    showNotification,
    updatePreferences
  };
}
