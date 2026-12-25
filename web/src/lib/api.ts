export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {},
): Promise<T> {
  const { token, headers, ...rest } = options;
  const authHeaders: Record<string, string> = {};
  if (token) {
    authHeaders['Authorization'] = `Bearer ${token}`;
  } else if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('unibank_token');
    if (stored) {
      authHeaders['Authorization'] = `Bearer ${stored}`;
    }
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders,
      ...(headers as Record<string, string>),
    },
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errBody = await res.json();
      message = Array.isArray(errBody.message)
        ? errBody.message.join(', ')
        : errBody.message || message;
    } catch {
      // ignore json parse error
    }
    throw new ApiError(res.status, message);
  }

  return res.json() as Promise<T>;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatCategoryLabel(cat: string): string {
  switch (cat) {
    case 'PUBLIC_SECTOR':
      return 'Public Sector Bank';
    case 'PRIVATE_SECTOR':
      return 'Private Sector Bank';
    case 'SMALL_FINANCE':
      return 'Small Finance Bank';
    default:
      return cat;
  }
}

export function formatDateIN(iso?: string): string {
  if (!iso) return 'N/A';
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
