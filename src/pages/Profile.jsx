import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { getMyReviews } from "../mockApi"; // swap to "../api" once your Django backend is live

export default function Profile() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getMyReviews(user.phone).then(setReviews).finally(() => setLoading(false));
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app-shell">
      <div className="profile-card">
        <div className="profile-identity">
          <div className="avatar-preview">
            {user.avatar ? (
              <img src={user.avatar} alt={`${user.name}'s profile photo`} />
            ) : (
              <span>{user.name.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div>
            <div className="profile-name">{user.name}</div>
            <div className="profile-phone">{user.phone}</div>
            {user.bio && <p className="profile-bio">{user.bio}</p>}
          </div>
        </div>
        <Link to="/settings" className="btn-outline">Edit profile</Link>
      </div>

      <h2 className="section-label">Your reviews</h2>
      {loading ? (
        <p style={{ color: "var(--color-ink-soft)" }}>Loading…</p>
      ) : reviews.length === 0 ? (
        <p style={{ color: "var(--color-ink-soft)" }}>You haven't left any reviews yet.</p>
      ) : (
        reviews.map((r) => (
          <div key={r.id} className="review">
            <div className="name"><Link to={`/listing/${r.listingId}`}>{r.listingTitle}</Link></div>
            <div className="stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
            <p>{r.text}</p>
          </div>
        ))
      )}
    </div>
  );
}
