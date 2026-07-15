const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix an app path with the GitHub Pages basePath. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) {
    return `${basePath}/${path}`;
  }
  if (path === "/") {
    return basePath || "/";
  }
  return `${basePath}${path}`;
}

export { basePath };
