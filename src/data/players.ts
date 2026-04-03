import davidAvatar from '@/assets/avatars/david.jpeg';
import elizabethAvatar from '@/assets/avatars/elizabeth.jpeg';
import alexAvatar from '@/assets/avatars/alex.jpeg';
import kathAvatar from '@/assets/avatars/kath.jpeg';
import emmaAvatar from '@/assets/avatars/emma.png';
import geoffAvatar from '@/assets/avatars/host.png';

export interface PlayerProfile {
  name: string;
  avatar: string;
}

// Edit this list to add/remove players for your quiz night
export const predefinedPlayers: PlayerProfile[] = [
  { name: "David", avatar: davidAvatar },
  { name: "Kath", avatar: kathAvatar },
  { name: "Elizabeth", avatar: elizabethAvatar },
  { name: "Alex", avatar: alexAvatar },
  { name: "Emma", avatar: emmaAvatar },
  { name: "Geoff", avatar: geoffAvatar }, // Quizmaster account - do not remove!
];

export const HOST_NAME = "Geoff";

export const isHost = (name: string): boolean => {
  return name.toLowerCase() === HOST_NAME.toLowerCase();
};

// Helper to check if avatar is an image path or emoji
export const isImageAvatar = (avatar: string): boolean => {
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
