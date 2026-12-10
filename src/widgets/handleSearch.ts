'use server';
import { redirect } from 'next/navigation';

export const handleSearch = async (value: string | undefined) => {
  if (value?.trim()) {
    redirect(`/articles?query=${encodeURIComponent(value)}`);
  } else {
    redirect('/articles');
  }
};
