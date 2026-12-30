/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // New for every build. Sent with the cached database reads, so a publish never starts from
  // the copy an earlier build left behind (which hid recent admin edits for a few minutes).
  env: { BUILD_STAMP: String(Date.now()) },
  // Photos never change under the same name, so keep resized copies for a month.
  images: { minimumCacheTTL: 2592000 },
  // Pages from earlier versions of the site, sent to where that content lives now.
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      // About was merged into the home page (client request, Dec 2026).
      to('/about', '/#about'),
      to('/courses', '/training'),
      to('/software-classes', '/training'),
      to('/internships', '/internship'),
      to('/internship-training', '/internship'),
      to('/journal-publication', '/research#journal'),
      to('/research-collaboration', '/research#journal'),
      to('/services', '/'),
      to('/services/research-publication', '/research#journal'),
      to('/services/research-collaboration', '/research#journal'),
      to('/services/research-support', '/research'),
      to('/research-areas', '/research'),
      to('/for-faculty', '/#audience'),
      to('/for-students', '/#audience'),
      to('/for-research-scholars', '/#audience'),
      to('/for-institutions', '/#audience'),
      to('/faq', '/faqs'),
      to('/privacy-policy', '/policies#privacy'),
      to('/terms', '/policies#terms'),
      to('/refund-policy', '/policies#refund'),
      to('/research-ethics', '/policies#ethics'),
      to('/authorship-policy', '/policies#ethics'),
      to('/disclaimer', '/policies#disclaimer'),
    ];
  },
};

export default nextConfig;
