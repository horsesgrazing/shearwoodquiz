export interface PlayerProfile {
  name: string;
  avatar: string;
}

// Edit this list to add/remove players for your quiz night
export const predefinedPlayers: PlayerProfile[] = [
  { name: "Neil", avatar: "🎅" },
  { name: "Geoff", avatar: "🦌" },
  { name: "Emma", avatar: "🎄" },
  { name: "Stuart", avatar: "⭐" },
  { name: "Sarah", avatar: "🎁" },
  { name: "Mike", avatar: "❄️" },
  { name: "Lisa", avatar: "🔔" },
  { name: "Dave", avatar: "🎿" },
  { name: "host1", avatar: "👑" }, // Host account - do not remove!
];

export const HOST_NAME = "host1";

export const isHost = (name: string): boolean => {
  return name.toLowerCase() === HOST_NAME.toLowerCase();
};
