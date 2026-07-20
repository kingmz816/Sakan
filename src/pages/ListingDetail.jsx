import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { getListing, contactListing, postReview, reportListing } from "../mockApi"; // swap to "../api" once your Django backend is live
import { useAuth } from "../auth/AuthContext";
import VerifiedBadge from "../components/VerifiedBadge";
import PhotoCarousel from "../components/PhotoCarousel";
import QuickFacts from "../components/QuickFacts";
import StarRatingInput from "../components/StarRatingInput";
import { FlagIcon } from "../components/icons";

const formatReviewDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function ListingDetail() {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const [listing, setListing] = useState(null);
  const [contactInfo, setContactInfo] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 0, text: "" });
  const [reviewError, setReviewError] = useState("");
  const [showReport, setShowReport] = useState(false);

  const load = () => getListing(id).then(setListing);
  useEffect(() => { load(); }, [id]);

  if (!listing) return <div className="app-shell"><p>Loading…</p></div>;

  const handleReveal = async () => {
    if (contactInfo) return; // already revealed this session — don't log a second contact
    const info = await contactListing(id, user?.phone);
    setContactInfo(info);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (reviewForm.rating === 0) {
      setReviewError("Select a star rating.");
      return;
    }
    setReviewError("");
    try {
      await postReview(id, { ...reviewForm, reviewer_name: user.name, reviewer_phone: user.phone });
      setReviewForm({ rating: 0, text: "" });
      load();
    } catch (err) {
      setReviewError(err.response?.data?.detail || "Something went wrong — try again.");
    }
  };

  const handleReport = async (reason) => {
    await reportListing(id, { reason });
    setShowReport(false);
    alert("Thanks — we'll take a look.");
  };

  return (
    <div className="app-shell">
      <p><Link to="/">&larr; Back to listings</Link></p>

      <PhotoCarousel photos={listing.photos} title={listing.title} />

      <div className="detail-header">
        <div className="detail-info">
          <div className="detail-price">{listing.price_bhd} <span className="price-unit">BHD/mo</span></div>
          <h1 style={{ fontSize: "1.15rem", marginTop: 4 }}>{listing.title}</h1>
        </div>
        <div className="detail-header-actions">
          {listing.verified && <VerifiedBadge />}
          {contactInfo ? (
            <div className="reveal-result">
              <a
                href={`tel:${contactInfo.phone_number.replace(/[^\d+]/g, "")}`}
                className="btn-outline reveal-phone"
              >
                {contactInfo.phone_number}
              </a>
              <button className="btn-primary" onClick={() => window.open(contactInfo.whatsapp_url, "_blank")}>
                Message on WhatsApp
              </button>
            </div>
          ) : (
            <button className="btn-primary" onClick={handleReveal}>Reveal Contact Number</button>
          )}
        </div>
      </div>

      <QuickFacts listing={listing} />

      <p>{listing.description}</p>

      {listing.contact_count > 0 && (
        <p className="contact-count">{listing.contact_count} people contacted about this listing</p>
      )}

      <h3 style={{ marginTop: 24, marginBottom: 10 }}>Reviews</h3>
      {listing.reviews.length === 0 ? (
        <p style={{ color: "var(--color-ink-soft)" }}>No reviews yet.</p>
      ) : (
        <div className="review-list">
          {listing.reviews.map((r) => (
            <div key={r.id} className="review-card">
              <div className="stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
              <div className="name">{r.reviewer_name}</div>
              <p className="text">{r.text}</p>
              <div className="date">{formatReviewDate(r.created_at)}</div>
            </div>
          ))}
        </div>
      )}

      <div className="write-review-card">
        <h3>Write a review</h3>
        {user ? (
          <form onSubmit={handleReview} className="review-form">
            <p className="reviewing-as">Reviewing as {user.name}</p>
            <StarRatingInput
              value={reviewForm.rating}
              onChange={(rating) => setReviewForm({ ...reviewForm, rating })}
            />
            <textarea
              className="btn-outline" placeholder="How did it go?" rows={3}
              value={reviewForm.text}
              onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
            />
            {reviewError && <p style={{ color: "var(--color-danger)", fontSize: "0.85rem" }}>{reviewError}</p>}
            <button type="submit" className="btn-primary">Submit review</button>
          </form>
        ) : (
          <Link
            to="/login" state={{ from: location.pathname }}
            className="btn-primary" style={{ display: "block", textAlign: "center", textDecoration: "none" }}
          >
            Log in to leave a review
          </Link>
        )}
      </div>

      <button className="report-trigger" onClick={() => setShowReport(true)}>
        <FlagIcon />
        Report this listing
      </button>
      {showReport && (
        <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
          <button className="btn-outline" onClick={() => handleReport("stale")}>Already rented</button>
          <button className="btn-outline" onClick={() => handleReport("fake")}>Looks fake</button>
          <button className="btn-outline" onClick={() => handleReport("other")}>Other issue</button>
        </div>
      )}
    </div>
  );
}
