import neilAvatar from '@/assets/avatars/neil.png';
import nickyAvatar from '@/assets/avatars/nicky.png';
import dannyAvatar from '@/assets/avatars/danny.png';
import sadieAvatar from '@/assets/avatars/sadie.png';
import amyAvatar from '@/assets/avatars/amy.png';
import bradAvatar from '@/assets/avatars/brad.png';

export interface PlayerProfile {
  name: string;
  avatar: string;
}

// Edit this list to add/remove players for your quiz night
export const predefinedPlayers: PlayerProfile[] = [
  { name: "Neil", avatar: neilAvatar },
  { name: "Nicky", avatar: nickyAvatar },
  { name: "Danny", avatar: dannyAvatar },
  { name: "Sadie", avatar: sadieAvatar },
  { name: "Amy", avatar: amyAvatar },
  { name: "Brad", avatar: bradAvatar },
  { name: "Mari", avatar: "🔔" },
  { name: "Ray", avatar: "🎿" },
  { name: "Emma", avatar: "✨" },
  { name: "Host", avatar: "👑" }, // Quizmaster account - do not remove!
];

export const HOST_NAME = "Host";

export const isHost = (name: string): boolean => {
  return name.toLowerCase() === HOST_NAME.toLowerCase();
};

// Helper to check if avatar is an image path or emoji
export const isImageAvatar = (avatar: string): boolean => {
  return avatar.startsWith('/') || avatar.includes('/assets/');
};
