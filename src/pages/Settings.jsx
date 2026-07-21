import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

// Downscale + compress to a JPEG data URL so a phone photo doesn't blow past
// localStorage's ~5MB quota (no backend upload yet, per the mock-auth scope).
function fileToAvatarDataUrl(file, maxSize = 240, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [avatarBusy, setAvatarBusy] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    await updateProfile({ name, phone, bio });
    setSaving(false);
    setSaved(true);
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarBusy(true);
    const avatar = await fileToAvatarDataUrl(file);
    await updateProfile({ avatar });
    setAvatarBusy(false);
    e.target.value = "";
  };

  const handleRemoveAvatar = async () => {
    setAvatarBusy(true);
    await updateProfile({ avatar: null });
    setAvatarBusy(false);
  };

  return (
    <div className="app-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Settings</h1>

        <div className="avatar-editor">
          <div className="avatar-preview">
            {user.avatar ? (
              <img src={user.avatar} alt="Your profile photo" />
            ) : (
              <span>{user.name.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="avatar-actions">
            <button
              type="button" className="btn-outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={avatarBusy}
            >
              {user.avatar ? "Change photo" : "Add photo"}
            </button>
            {user.avatar && (
              <button type="button" className="report-link" onClick={handleRemoveAvatar} disabled={avatarBusy}>
                Remove photo
              </button>
            )}
            <input
              ref={fileInputRef} type="file" accept="image/*" hidden
              onChange={handleAvatarChange}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="settings-name">Name</label>
          <input
            id="settings-name" className="btn-outline"
            value={name} onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="settings-phone">Phone</label>
          <input
            id="settings-phone" className="btn-outline"
            value={phone} onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="settings-bio">Bio</label>
          <textarea
            id="settings-bio" className="btn-outline" rows={3}
            placeholder="Tell owners a little about yourself (optional)"
            value={bio} onChange={(e) => setBio(e.target.value)}
          />
        </div>
        {saved && <p className="auth-note">Saved.</p>}
        <button className="btn-primary" type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </button>
        <button type="button" className="report-link" onClick={() => navigate("/profile")}>
          Back to profile
        </button>
      </form>
    </div>
  );
}
