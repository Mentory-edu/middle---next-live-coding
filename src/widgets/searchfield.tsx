'use client';

import { Input } from '@/shared/ui/input';
// import { Button } from '@/shared/ui/button';
// import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { handleSearch } from './handleSearch';

const Searchfield = ({ initialQuery = '' }) => {
  const [query, setQuery] = useState(initialQuery);

  const [debouncedValue] = useDebounce(query, 800);

  //   const router = useRouter();

  //   const handleSearch = async () => {
  //     if (debouncedValue.trim()) {
  //       router.push(`/articles?query=${encodeURIComponent(debouncedValue)}`);
  //       return;
  //     } else {
  //       router.push('/articles');
  //     }
  //   };

  useEffect(() => {
    handleSearch(debouncedValue);
  }, [debouncedValue]);

  return (
    <Input
      name="query"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};

export default Searchfield;
