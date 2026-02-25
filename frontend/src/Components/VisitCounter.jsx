import { useState, useEffect } from 'react';
import { database } from '../firebase';
import { ref, onValue, runTransaction } from "firebase/database";

export default function VisitCounter() {
  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    const visitsRef = ref(database, 'visits'); // Database path
    
    // Only count once per session
    if (!sessionStorage.getItem('visited')) {
      sessionStorage.setItem('visited', 'true');
      
      // Increment count in Firebase
      runTransaction(visitsRef, (currentCount) => {
        return (currentCount || 0) + 1;
      });
    }

    // Listen for real-time updates
    const unsubscribe = onValue(visitsRef, (snapshot) => {
      setVisitCount(snapshot.val() || 0);
    });

    return () => unsubscribe(); // Cleanup
  }, []);

  return (
    <div className="visit-counter">
      Total Visits: <strong>{visitCount.toLocaleString()}</strong>
    </div>
  );
}