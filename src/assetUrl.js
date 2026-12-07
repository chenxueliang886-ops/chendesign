// Resolve public assets for both localhost and GitHub project Pages.
export const assetUrl = path => import.meta.env.BASE_URL + path.replace(/^\/+/, '');
