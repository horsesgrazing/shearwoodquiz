export interface PlayerProfile {
  name: string;
  avatar: string;
}

// Edit this list to add/remove players for your quiz night
export const predefinedPlayers: PlayerProfile[] = [
  { name: "David", avatar: "🐰" },
  { name: "Geoff", avatar: "🥚" },
  { name: "Kath", avatar: "🌷" },
  { name: "Elizabeth", avatar: "🐣" },
  { name: "Alex", avatar: "🌸" },
  { name: "Emma", avatar: "🦋" },
  { name: "Host", avatar: "🐇" }, // Quizmaster account - do not remove!
];

export const HOST_NAME = "Host";

export const isHost = (name: string): boolean => {
  return name.toLowerCase() === HOST_NAME.toLowerCase();
};

// Helper to check if avatar is an image path or emoji
export const isImageAvatar = (avatar: string): boolean => {
  // Vite bundled assets, data URLs, or regular paths
  return (
    avatar.startsWith('/') ||
    avatar.startsWith('data:') ||
    avatar.includes('/assets/') ||
    avatar.includes('.png') ||
    avatar.includes('.jpg') ||
    avatar.includes('.jpeg')
  );
};

export const getPredefinedAvatarForName = (name: string): string | null => {
  const normalized = name.trim().toLowerCase();
  const match = predefinedPlayers.find((p) => p.name.toLowerCase() === normalized);
  return match?.avatar ?? null;
};
