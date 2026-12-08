export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v) => /^[+()\d][\d\s\-()+]{6,}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 7;
