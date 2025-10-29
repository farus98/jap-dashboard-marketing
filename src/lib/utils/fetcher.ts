const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

export async function fetcher(url: string) {
  console.log('ap', API_KEY);

  // if (!API_KEY) {
  //   throw new Error('API key is required');
  // }

  const res = await fetch(url, {
    headers: {
      // 'api-key': API_KEY,
      'api-key': 'https://rb.gy/1e7y4t',
    },
  });

  if (!res.ok) throw new Error('Gagal memuat data');
  return res.json();
}
