import type { AppEntry, AppsCatalog, AppStatus, HostConfig } from '../types/catalog';

const VALID_STATUSES: ReadonlySet<string> = new Set<AppStatus>(['active', 'beta', 'coming-soon']);
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const HEX_COLOR_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function isSafeHttpUrl(value: string): boolean {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function validateCatalog(
  raw: unknown
): { ok: true; data: AppsCatalog } | { ok: false; errors: string[] } {
  const errors: string[] = [];

  if (!isRecord(raw)) {
    return { ok: false, errors: ['Catalog root must be a JSON object.'] };
  }

  if (raw.schemaVersion !== 1) {
    errors.push('schemaVersion must equal 1.');
  }

  const updatedAt = asNonEmptyString(raw.updatedAt);
  if (!updatedAt || !DATE_REGEX.test(updatedAt)) {
    errors.push('updatedAt must be formatted as YYYY-MM-DD.');
  }

  if (!Array.isArray(raw.hosts) || raw.hosts.length === 0) {
    errors.push('hosts must be a non-empty array.');
  }

  const hosts: HostConfig[] = [];
  const hostIds = new Set<string>();

  if (Array.isArray(raw.hosts)) {
    raw.hosts.forEach((item, index) => {
      if (!isRecord(item)) {
        errors.push(`hosts[${index}] must be an object.`);
        return;
      }
      const id = asNonEmptyString(item.id);
      const label = asNonEmptyString(item.label);
      const color = asNonEmptyString(item.color);
      const description = typeof item.description === 'string' ? item.description.trim() : undefined;

      if (!id) errors.push(`hosts[${index}].id is required.`);
      if (!label) errors.push(`hosts[${index}].label is required.`);
      if (!color || !HEX_COLOR_REGEX.test(color)) {
        errors.push(`hosts[${index}].color must be a valid hex color.`);
      }
      if (id && hostIds.has(id)) {
        errors.push(`Duplicate host id "${id}".`);
      }

      if (id && label && color && HEX_COLOR_REGEX.test(color) && !hostIds.has(id)) {
        hostIds.add(id);
        hosts.push({
          id,
          label,
          color,
          ...(description ? { description } : {}),
        });
      }
    });
  }

  if (!Array.isArray(raw.apps)) {
    errors.push('apps must be an array.');
  }

  const apps: AppEntry[] = [];
  const appIds = new Set<string>();

  if (Array.isArray(raw.apps)) {
    raw.apps.forEach((item, index) => {
      if (!isRecord(item)) {
        errors.push(`apps[${index}] must be an object.`);
        return;
      }

      const id = asNonEmptyString(item.id);
      const name = asNonEmptyString(item.name);
      const subtitle = asNonEmptyString(item.subtitle);
      const hostId = asNonEmptyString(item.hostId);
      const version = asNonEmptyString(item.version);
      const status = asNonEmptyString(item.status);
      const category = asNonEmptyString(item.category);
      const icon = asNonEmptyString(item.icon);
      const accentColor = asNonEmptyString(item.accentColor);
      const appUpdatedAt = asNonEmptyString(item.updatedAt);

      if (!id) errors.push(`apps[${index}].id is required.`);
      if (id && appIds.has(id)) errors.push(`Duplicate app id "${id}".`);
      if (!name) errors.push(`apps[${index}].name is required.`);
      if (!subtitle) errors.push(`apps[${index}].subtitle is required.`);
      if (!hostId || !hostIds.has(hostId)) {
        errors.push(`apps[${index}].hostId "${hostId ?? ''}" does not match any configured host.`);
      }
      if (!version) errors.push(`apps[${index}].version is required.`);
      if (!status || !VALID_STATUSES.has(status)) {
        errors.push(`apps[${index}].status must be active | beta | coming-soon.`);
      }
      if (!category) errors.push(`apps[${index}].category is required.`);
      if (!icon) errors.push(`apps[${index}].icon is required.`);
      if (!accentColor || !HEX_COLOR_REGEX.test(accentColor)) {
        errors.push(`apps[${index}].accentColor must be a valid hex color.`);
      }
      if (!appUpdatedAt || !DATE_REGEX.test(appUpdatedAt)) {
        errors.push(`apps[${index}].updatedAt must be formatted as YYYY-MM-DD.`);
      }

      const rawUrl = typeof item.url === 'string' ? item.url.trim() : undefined;
      let normalizedUrl: string | undefined;
      if (item.url !== undefined && typeof item.url !== 'string') {
        errors.push(`apps[${index}].url must be a string when provided.`);
      } else if (status === 'coming-soon') {
        if (rawUrl && !isSafeHttpUrl(rawUrl)) {
          errors.push(`apps[${index}].url must be a valid http/https URL when supplied.`);
        } else if (rawUrl) {
          normalizedUrl = rawUrl;
        }
      } else {
        if (!rawUrl || !isSafeHttpUrl(rawUrl)) {
          errors.push(`apps[${index}].url is required and must be http/https for ${status} apps.`);
        } else {
          normalizedUrl = rawUrl;
        }
      }

      const rawRepoUrl = typeof item.repoUrl === 'string' ? item.repoUrl.trim() : undefined;
      let normalizedRepoUrl: string | undefined;
      if (item.repoUrl !== undefined && typeof item.repoUrl !== 'string') {
        errors.push(`apps[${index}].repoUrl must be a string when provided.`);
      } else if (rawRepoUrl) {
        if (!isSafeHttpUrl(rawRepoUrl)) {
          errors.push(`apps[${index}].repoUrl must be a valid http/https URL.`);
        } else {
          normalizedRepoUrl = rawRepoUrl;
        }
      }

      if (
        id &&
        !appIds.has(id) &&
        name &&
        subtitle &&
        hostId &&
        hostIds.has(hostId) &&
        version &&
        status &&
        VALID_STATUSES.has(status) &&
        category &&
        icon &&
        accentColor &&
        HEX_COLOR_REGEX.test(accentColor) &&
        appUpdatedAt &&
        DATE_REGEX.test(appUpdatedAt)
      ) {
        appIds.add(id);
        apps.push({
          id,
          name,
          subtitle,
          ...(normalizedUrl ? { url: normalizedUrl } : {}),
          ...(normalizedRepoUrl ? { repoUrl: normalizedRepoUrl } : {}),
          hostId,
          version,
          status: status as AppStatus,
          category,
          icon,
          accentColor,
          updatedAt: appUpdatedAt,
        });
      }
    });
  }

  if (errors.length > 0 || !updatedAt) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      schemaVersion: 1,
      updatedAt,
      hosts,
      apps,
    },
  };
}
