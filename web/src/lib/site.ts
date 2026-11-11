export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sapo-juridico.vercel.app";
export const REPO_URL = "https://github.com/Caiorhcp/sapo-juridico";
export const AUTHOR_URL = "https://caio-goncalves.vercel.app";

export const absolute = (path: string) => new URL(path, SITE_URL).toString();
