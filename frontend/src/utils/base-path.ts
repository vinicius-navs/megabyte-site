/**
 * Caminho base do site. É "/" quando o site fica na raiz do domínio e
 * "/megabyte-site/" no GitHub Pages (definido por BASE_PATH no build).
 */
export const BASE_URL = import.meta.env.BASE_URL;

/** basename do React Router: "" na raiz, "/megabyte-site" em uma subpasta. */
export const ROUTER_BASENAME = BASE_URL.replace(/\/+$/, '');

/** Endereço de um arquivo da pasta public/ (ex.: "/images/foto.webp") com o caminho base. */
export function publicAsset(path: string) {
  return /^(?:[a-z]+:)?\/\//i.test(path) ? path : `${BASE_URL}${path.replace(/^\/+/, '')}`;
}

/** Remove o caminho base de um pathname do navegador ("/megabyte-site/privacidade" → "/privacidade"). */
export function stripBase(pathname: string) {
  const rest =
    ROUTER_BASENAME && pathname.startsWith(ROUTER_BASENAME)
      ? pathname.slice(ROUTER_BASENAME.length)
      : pathname;
  return rest.replace(/\/+$/, '') || '/';
}
