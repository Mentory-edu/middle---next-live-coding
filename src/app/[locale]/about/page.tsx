import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Page',
  description: 'Information about the app',
};
export default async function AboutPage() {
  const lastDate = new Date().toLocaleString();

  return (
    <>
      <div>About page</div>
      <p>Дата последнего изменения: {lastDate}</p>;
    </>
  );
}
