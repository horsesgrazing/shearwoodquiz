export interface PlayerProfile {
  name: string;
  avatar: string;
}

// Edit this list to add/remove players for your quiz night
export const predefinedPlayers: PlayerProfile[] = [
  { name: "Neil", avatar: "🎅" },
  { name: "Nicky", avatar: "🎄" },
  { name: "Danny", avatar: "🦌" },
  { name: "Sadie", avatar: "⭐" },
  { name: "Amy", avatar: "🎁" },
  { name: "Brad", avatar: "❄️" },
  { name: "Mari", avatar: "🔔" },
  { name: "Ray", avatar: "🎿" },
  { name: "Emma", avatar: "✨" },
  { name: "Host", avatar: "👑" }, // Quizmaster account - do not remove!
];

export const HOST_NAME = "Host";

export const isHost = (name: string): boolean => {
  return name.toLowerCase() === HOST_NAME.toLowerCase();
};
