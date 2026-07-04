export const getLocalizedField = (item, field, language) => {
  const suffix = language === 'ur' ? 'ur' : 'en';
  const camelKey = `${field}${suffix.charAt(0).toUpperCase()}${suffix.slice(1)}`;
  const snakeKey = `${field}_${suffix}`;

  return item?.[camelKey] || item?.[snakeKey] || item?.[field] || '';
};
