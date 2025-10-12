import React, { useState, useEffect } from "react";
import { supabase } from "../../services/supabaseClient"; // Adjust the import path as necessary
import { Counselor, Page } from "../../types"; // Assuming Counselor type is in types.ts

interface CounselorDashboardProps {
  counselor: Counselor; // The logged-in counselor's details
  onLogout: () => void;
}

const CounselorDashboard: React.FC<CounselorDashboardProps> = ({ counselor, onLogout }) => {
  const [bookings, setBookings] = useState<any[]>([]); // You'd create a proper 'Booking' type
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          student:profiles ( id, email )
        `)
        .eq('counselor_id', counselor.id);

      if (error) {
        console.error("Error fetching bookings:", error.message);
      } else {
        setBookings(data || []);
      }
      setLoading(false);
    };

    fetchBookings();
  }, [counselor.id]);

  return (
    <div className="flex h-screen bg-slate-100">
      <nav className="w-64 bg-white shadow-lg p-4 flex flex-col">
        <h1 className="text-2xl font-bold text-center text-sky-600 mb-8">Counselor Portal</h1>
        <div className="text-center mb-8">
            <img src={counselor.imageUrl} alt={counselor.name} className="w-24 h-24 rounded-full mx-auto mb-2" />
            <h2 className="font-bold text-lg">{counselor.name}</h2>
            <p className="text-sm text-slate-500">{counselor.specialty}</p>
        </div>
        <button onClick={onLogout} className="mt-auto w-full bg-red-500 text-white font-bold py-2 rounded-lg hover:bg-red-600">
            Logout
        </button>
      </nav>
      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-6">Upcoming Bookings</h2>
        {loading ? (
          <p>Loading bookings...</p>
        ) : (
          <div className="space-y-4">
            {bookings.length > 0 ? bookings.map(booking => (
              <div key={booking.id} className="bg-white p-4 rounded-lg shadow">
                <p><strong>Student ID:</strong> {booking.student?.id || 'N/A'}</p>
                <p><strong>Status:</strong> <span className="font-semibold capitalize">{booking.status}</span></p>
                <p><strong>Requested At:</strong> {new Date(booking.created_at).toLocaleString()}</p>
              </div>
            )) : (
              <p>No new booking requests.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default CounselorDashboard;