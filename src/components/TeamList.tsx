import TeamCard from "./TeamCard";

export default function TeamList({ teams }: { teams: any[] }) {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "12px",
      }}
    >
      {teams.map((team, idx) => {
        const key = team.id ?? team.school ?? team.schoolName ?? idx;
        return <TeamCard key={key} team={team} />;
      })}
    </section>
  );
}