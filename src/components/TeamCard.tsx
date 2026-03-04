type Team = {
  tid?: number;
  school?: string;
  name?: string;      // mascot name in your JSON
  city?: string;
  state?: string;
};

export default function TeamCard({ team }: { team: Team }) {
  const school = team.school ?? "Unknown School";
  const mascot = team.name ?? "Unknown Mascot";
  const location = [team.city, team.state].filter(Boolean).join(", ") || "Unknown Location";

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "12px",
        background: "white",
      }}
    >
      <h2 style={{ margin: "0 0 6px 0" }}>{school}</h2>
      <div>
        <strong>Mascot:</strong> {mascot}
      </div>
      <div>
        <strong>Location:</strong> {location}
      </div>
    </article>
  );
}