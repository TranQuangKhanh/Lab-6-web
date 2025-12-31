import SettingsToggle from "./SettingsToggle";

// Simulate server-side data fetch with delay
async function fetchUserProfile() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "Nguyen Van A", email: "nguyenvana@example.com" });
    }, 800);
  });
}

export default async function DashboardPage() {
  const profile = await fetchUserProfile();

  return (
    <section style={{ padding: 24 }}>
      <h1>Overview</h1>
      <div style={{ marginTop: 12 }}>
        <strong>User Profile (fetched on server):</strong>
        <div>Name: {profile.name}</div>
        <div>Email: {profile.email}</div>
      </div>

      <hr style={{ margin: "24px 0" }} />

      <SettingsToggle />
    </section>
  );
}
