import React, { createContext, useContext, useState, useEffect } from 'react';

interface PlayerContextType {
  currentPlayer: string | null;
  playerAvatar: string | null;
  setCurrentPlayer: (name: string, avatar: string) => void;
  clearPlayer: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPlayer, setCurrentPlayerState] = useState<string | null>(() => {
    return localStorage.getItem('quiz_player_name');
  });
  const [playerAvatar, setPlayerAvatar] = useState<string | null>(() => {
    return localStorage.getItem('quiz_player_avatar');
  });

  const setCurrentPlayer = (name: string, avatar: string) => {
    setCurrentPlayerState(name);
    setPlayerAvatar(avatar);
    localStorage.setItem('quiz_player_name', name);
    localStorage.setItem('quiz_player_avatar', avatar);
  };

  const clearPlayer = () => {
    setCurrentPlayerState(null);
    setPlayerAvatar(null);
    localStorage.removeItem('quiz_player_name');
    localStorage.removeItem('quiz_player_avatar');
  };

  return (
    <PlayerContext.Provider value={{ currentPlayer, playerAvatar, setCurrentPlayer, clearPlayer }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayerContext = () => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayerContext must be used within a PlayerProvider');
  }
  return context;
};
