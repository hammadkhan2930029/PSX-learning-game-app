export const getLocalizedText = (value, language = 'en') => {
  if (!value) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'object') {
    return value[language] || value.en || '';
  }

  return String(value);
};
