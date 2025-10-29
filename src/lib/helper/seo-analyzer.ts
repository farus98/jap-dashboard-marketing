type SeoAnalysisResult = {
  wordCount: number;
  charCount: number;
  keywordCount: number;
  keywordDensity: number; // dalam persen
  readabilityScore: number; // Flesch Reading Ease (sederhana)
  suggestions: string[];
};

export function analyzeSeoText(
  text: string,
  focusKeyword: string
): SeoAnalysisResult {
  const suggestions: string[] = [];

  // Hitung karakter dan kata
  const charCount = text.length;
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  console.log('foc', focusKeyword);

  // Hitung kemunculan kata kunci (case insensitive)
  const keywordRegex = new RegExp(
    `\\b${focusKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`,
    'gi'
  );
  const keywordMatches = text.match(keywordRegex);
  const keywordCount = keywordMatches ? keywordMatches.length : 0;

  // Hitung kepadatan kata kunci (%)
  const keywordDensity = wordCount > 0 ? (keywordCount / wordCount) * 100 : 0;

  // Hitung skor keterbacaan sederhana (Flesch Reading Ease)
  // Rumus sederhana: 206.835 - 1.015*(words/sentences) - 84.6*(syllables/words)
  // Untuk kesederhanaan, kita hitung jumlah kalimat dan perkiraan suku kata
  const sentences = text.split(/[.!?]+/).filter(Boolean).length || 1;

  // Fungsi sederhana hitung suku kata perkiraan
  function countSyllables(word: string): number {
    word = word.toLowerCase();
    if (word.length <= 3) return 1;
    const syllableMatches = word.match(/[aeiouy]{1,2}/g);
    return syllableMatches ? syllableMatches.length : 1;
  }

  const syllables = words.reduce((acc, w) => acc + countSyllables(w), 0);

  const readabilityScore = Math.round(
    206.835 - 1.015 * (wordCount / sentences) - 84.6 * (syllables / wordCount)
  );

  // Saran berdasarkan metrik
  if (wordCount < 200)
    suggestions.push(
      'Teks terlalu pendek, usahakan minimal 200 kata untuk SEO yang baik.'
    );
  if (wordCount > 3000)
    suggestions.push(
      'Teks terlalu panjang, pertimbangkan untuk membaginya menjadi beberapa bagian.'
    );
  if (keywordDensity < 0.5)
    suggestions.push(
      'Kepadatan kata kunci terlalu rendah, tambahkan kata kunci utama lebih sering.'
    );
  if (keywordDensity > 3)
    suggestions.push(
      'Kepadatan kata kunci terlalu tinggi, hindari keyword stuffing.'
    );
  if (readabilityScore < 50)
    suggestions.push(
      'Teks sulit dibaca, gunakan kalimat yang lebih sederhana.'
    );

  return {
    wordCount,
    charCount,
    keywordCount,
    keywordDensity: parseFloat(keywordDensity.toFixed(2)),
    readabilityScore,
    suggestions,
  };
}
