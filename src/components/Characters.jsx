import './Characters.css'

const characters = [
  {
    id: "iron-man",
    name: "Iron Man",
    alias: "Tony Stark",
    emoji: "🦾",
    bio: "Genius billionaire who built a powered armor suit.",
  },
  {
    id: "spider-man",
    name: "Spider-Man",
    alias: "Peter Parker",
    emoji: "🕷️",
    bio: "Bitten by a radioactive spider, protector of New York.",
  },
  {
    id: "black-widow",
    name: "Black Widow",
    alias: "Natasha Romanoff",
    emoji: "🕸️",
    bio: "World's greatest spy and deadliest assassin.",
  },
  {
    id: "thor",
    name: "Thor",
    alias: "God of Thunder",
    emoji: "⚡",
    bio: "Asgardian god and worthy wielder of Mjolnir.",
  },
  {
    id: "doctor-strange",
    name: "Doctor Strange",
    alias: "Stephen Strange",
    emoji: "🔮",
    bio: "Sorcerer Supreme, guardian against mystical threats.",
  },
  {
    id: "black-panther",
    name: "Black Panther",
    alias: "T'Challa",
    emoji: "🐾",
    bio: "King of Wakanda, empowered by Vibranium technology.",
  },
];

export default function Characters() {
  return (
    <div className="page">
      <h1 className="page-title">CHARACTERS</h1>
      <p className="page-subtitle">Click a hero to learn more</p>
      <div className="characters-grid">
        {characters.map((char) => (
          <div key={char.id} className="character-card">
            <div className="character-emoji">{char.emoji}</div>
            <div className="character-name">{char.name}</div>
            <div className="character-alias">{char.alias}</div>
            <div className="character-bio">{char.bio}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
