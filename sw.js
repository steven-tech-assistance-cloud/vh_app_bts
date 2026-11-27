self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // Cho phép tải dữ liệu trực tiếp từ mạng
});
