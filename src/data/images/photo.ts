

export const photo = (id: string, width = 1400) => `${import.meta.env.BASE_URL}images/${id}-${width}.jpg`;
