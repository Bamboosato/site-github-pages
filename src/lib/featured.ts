/** The same ordered configuration is applied to each language's app records. */
export function selectFeaturedApps<T extends { data: { appId: string } }>(apps: readonly T[], ids: readonly string[]): T[] {
  const byId = new Map(apps.map((app) => [app.data.appId, app]));
  return ids.flatMap((id) => {
    const app = byId.get(id);
    return app ? [app] : [];
  });
}

export function validateFeaturedAppIds(
  ids: unknown,
  apps: ReadonlyArray<{ data: { appId: string; locale: string } }>,
): string[] {
  const prefix = 'src/config/featured-apps.json:';
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 3 ||
      !ids.every((id) => typeof id === 'string' && id.trim() === id && id.length > 0)) {
    return [`${prefix} expected an ordered list of 1 to 3 app IDs`];
  }
  const errors: string[] = [];
  if (new Set(ids).size !== ids.length) errors.push(`${prefix} duplicate app ID`);
  for (const id of new Set(ids)) {
    if (!['ja', 'en'].every((locale) => apps.some((app) => app.data.locale === locale && app.data.appId === id))) {
      errors.push(`${prefix} ${id} must refer to an app listed in both languages`);
    }
  }
  return errors;
}
