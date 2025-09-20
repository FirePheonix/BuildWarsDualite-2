export const calculateReadingTime = (text: string): number => {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes;
};

export const formatReadingTime = (minutes: number): string => {
  if (minutes === 1) return '1 min read';
  return `${minutes} min read`;
};