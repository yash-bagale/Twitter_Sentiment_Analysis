export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleString();
};
