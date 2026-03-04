import "./App.css";
import Header from "./components/Header";
import TeamList from "./components/TeamList";
import teamsData from "./teams.json";

export default function App() {
  const teams = Array.isArray(teamsData)
    ? teamsData
    : (teamsData as any).teams ?? (teamsData as any).data ?? (teamsData as any).items ?? [];

  return (
    <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "16px" }}>
      <Header />
      <TeamList teams={teams} />
    </main>
  );
}