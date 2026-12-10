import { Metadata } from 'next';
import { connection } from 'next/server';

export const metadata: Metadata = {
  title: 'About Page',
  description: 'Information about the app',
};
export default async function AboutTestPage() {
  await connection();

  const lastDate = new Date().toLocaleString();

  return (
    <>
      <div>About test page</div>
      <p>Дата последнего изменения: {lastDate}</p>;
    </>
  );
}
