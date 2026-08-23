'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export interface ActionResponse {
  success?: boolean;
  error?: string;
}

export async function createQuoteLead(prevState: ActionResponse | null, formData: FormData): Promise<ActionResponse> {
  const name = formData.get('name') as string;
  const mobile = formData.get('mobile') as string;
  const email = formData.get('email') as string;
  const address = formData.get('address') as string;
  const purpose = formData.get('purpose') as string;

  if (!name || !email || !mobile || !address || !purpose) {
    return { error: 'All fields are required.' };
  }

  try {
    await db.quoteLead.create({
      data: {
        name,
        email,
        mobile,
        address,
        purpose,
      },
    });

    revalidatePath('/admin');
    return { success: true };
  } catch (err: any) {
    console.error('Failed to create quote lead:', err);
    return { error: 'Failed to submit quote. Please try again.' };
  }
}
