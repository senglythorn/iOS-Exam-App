const getPhoto = (name: string): string => {
  return new URL(`../assets/${name}`, import.meta.url).href;
};

export default getPhoto;
