const HOST_TOKEN_KEY = 'quiz_host_token';
const PLAYER_TOKEN_PREFIX = 'quiz_player_token_';

const playerTokenKey = (name: string) => `${PLAYER_TOKEN_PREFIX}${name.trim().toLowerCase()}`;

export const getPlayerToken = (name: string): string | null =>
  localStorage.getItem(playerTokenKey(name));

export const setPlayerToken = (name: string, token: string) => {
  localStorage.setItem(playerTokenKey(name), token);
};

export const getCurrentPlayerToken = (): string | null => {
  const name = localStorage.getItem('quiz_player_name');
  return name ? getPlayerToken(name) : null;
};

export const getHostToken = (): string | null => localStorage.getItem(HOST_TOKEN_KEY);

export const setHostToken = (token: string) => {
  localStorage.setItem(HOST_TOKEN_KEY, token);
};
