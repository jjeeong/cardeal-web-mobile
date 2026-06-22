import { appConfig } from '$lib/config/app';

type ApiOptions = RequestInit & {
	query?: Record<string, string | number | boolean | null | undefined>;
};

export class ApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly body: unknown
	) {
		super(message);
		this.name = 'ApiError';
	}
}

export function createApiUrl(path: string, query?: ApiOptions['query']) {
	const url = new URL(path.startsWith('http') ? path : path, appConfig.apiBaseUrl);

	for (const [key, value] of Object.entries(query ?? {})) {
		if (value !== null && value !== undefined && value !== '') {
			url.searchParams.set(key, String(value));
		}
	}

	return url;
}

export async function apiFetch<T>(path: string, options: ApiOptions = {}) {
	const { query, headers, body, ...init } = options;
	const response = await fetch(createApiUrl(path, query), {
		credentials: 'include',
		...init,
		headers: {
			Accept: 'application/json',
			...(body ? { 'Content-Type': 'application/json' } : {}),
			...headers
		},
		body
	});

	const contentType = response.headers.get('content-type') ?? '';
	const data = contentType.includes('application/json') ? await response.json() : await response.text();

	if (!response.ok) {
		throw new ApiError(response.statusText || 'API request failed', response.status, data);
	}

	return data as T;
}
