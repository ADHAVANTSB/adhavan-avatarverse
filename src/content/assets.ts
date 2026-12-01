const base = import.meta.env.BASE_URL;

export const assetUrl = (path: string) =>
  `${base}${path.replace(/^\/+/, "")}`;

export const characterAsset = assetUrl("models/character.enc?v=2");
export const environmentAsset = assetUrl("models/char_enviorment.hdr?v=2");
