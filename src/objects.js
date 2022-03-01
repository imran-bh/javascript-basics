// Object manipulation
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  const cloned = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    cloned[key] = deepClone(obj[key]);
  }
  return cloned;
};

export const merge = (...objects) => 
  objects.reduce((result, obj) => ({ ...result, ...obj }), {});

export const pick = (obj, keys) => 
  keys.reduce((result, key) => {
    if (key in obj) result[key] = obj[key];
    return result;
  }, {});
