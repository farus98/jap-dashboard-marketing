// function analyzeSeo(content: string, focusKeyword: string): SeoData {
//   const keywordDensity = calculateKeywordDensity(content, focusKeyword);
//   const seoTitle = content.slice(0, 60); // contoh ambil 60 karakter pertama sebagai title
//   const metaDescription = content.slice(0, 160); // contoh meta description

//   const recommendations = [];

//   if (keywordDensity < 1) {
//     recommendations.push(
//       'Keyword density terlalu rendah, tambahkan keyword utama.'
//     );
//   }
//   if (metaDescription.length < 50) {
//     recommendations.push('Meta description terlalu pendek.');
//   }
//   // Tambahkan aturan lain sesuai kebutuhan

//   const seoScore = 100 - recommendations.length * 20; // contoh scoring sederhana

//   return {
//     focusKeyword,
//     seoTitle,
//     metaDescription,
//     slug: '', // bisa generate slug dari judul
//     readabilityScore: 0, // bisa hitung dengan library readability
//     keywordDensity,
//     seoScore,
//     recommendations,
//   };
// }
