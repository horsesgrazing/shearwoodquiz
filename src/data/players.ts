import neilAvatar from '@/assets/avatars/neil.png';
import nickyAvatar from '@/assets/avatars/nicky.png';
import dannyAvatar from '@/assets/avatars/danny.png';
import sadieAvatar from '@/assets/avatars/sadie.png';
import amyAvatar from '@/assets/avatars/amy.png';
import bradAvatar from '@/assets/avatars/brad.png';
import mariAvatar from '@/assets/avatars/mari.png';
import rayAvatar from '@/assets/avatars/ray.png';
import emmaAvatar from '@/assets/avatars/emma.png';
import hostAvatar from '@/assets/avatars/host.png';
import rayjrAvatar from '@/assets/avatars/rayjr.png';
import emilyAvatar from '@/assets/avatars/emily.png';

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
  { name: "Mari", avatar: mariAvatar },
  { name: "Ray", avatar: rayAvatar },
  { name: "Emma", avatar: emmaAvatar },
  { name: "Emily", avatar: emilyAvatar },
  { name: "Ray Jr", avatar: rayjrAvatar },
  { name: "Host", avatar: hostAvatar }, // Quizmaster account - do not remove!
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
