'use server';

import { cookies } from 'next/headers';

export interface LoginResponse {
  success?: boolean;
  error?: string;
}

export async function loginAdmin(prevState: LoginResponse | null, formData: FormData): Promise<LoginResponse> {
  const password = formData.get('password') as string;
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set('admin_session', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    return { success: true };
  } else {
    return { error: 'Incorrect password.' };
  }
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
}
