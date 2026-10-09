import { cn } from '@/lib/utils';
import { getPredefinedAvatarForName, isImageAvatar } from '@/data/players';

export const FaceoffAvatar = ({ name, className }: { name: string; className?: string }) => {
  const avatar = getPredefinedAvatarForName(name);
  return (
    <div className={cn('rounded-full overflow-hidden border-4 border-foreground bg-accent shadow-pop flex items-center justify-center', className)}>
      {avatar && isImageAvatar(avatar) ? (
        <img src={avatar} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span className="font-display text-4xl text-foreground">{name.slice(0, 1)}</span>
      )}
    </div>
  );
};
