import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function formatLabel(value) {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
}

function UserDetails({ data }) {
  return (
    <div className="details-grid">
      {Object.entries(data).map(([key, value]) => {
        if (value === null || value === undefined) {
          return null;
        }

        if (key === "image") {
          return null;
        }

        if (typeof value === "object") {
          return (
            <div className="detail-card nested-card" key={key}>
              <h3>{formatLabel(key)}</h3>
              <UserDetails data={value} />
            </div>
          );
        }

        return (
          <div className="detail-card" key={key}>
            <span>{formatLabel(key)}</span>
            <strong>
              {key.toLowerCase().includes("password")
                ? "••••••••"
                : String(value)}
            </strong>
          </div>
        );
      })}
    </div>
  );
}

function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const id = localStorage.getItem("id");
    const token = localStorage.getItem("token");

    async function fetchUser() {
      try {
        const response = await fetch(`https://dummyjson.com/users/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch profile");
        }

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("id");
    navigate("/", { replace: true });
  }

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (error) {
    return (
      <div className="loading">
        <p>{error}</p>
        <button onClick={handleLogout}>Back to Login</button>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="profile-container">
      <header className="profile-header">
        <h1>My Profile</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <section className="profile-card">
        <div className="user-intro">
          <img src={user.image} alt={user.firstName} />

          <div>
            <h2>
              {user.firstName} {user.lastName}
            </h2>
            <p>{user.email}</p>
            <p>@{user.username}</p>
          </div>
        </div>

        <div className="profile-information">
          <h2>User Information</h2>
          <UserDetails data={user} />
        </div>
      </section>
    </div>
  );
}

export default Profile;
