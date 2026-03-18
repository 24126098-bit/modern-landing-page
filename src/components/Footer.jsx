export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-xl font-bold mb-4">NextGen</h2>
          <p>Giải pháp landing page hiện đại.</p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Links</h3>
          <ul className="space-y-2">
            <li>Trang chủ</li>
            <li>Tính năng</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Mạng xã hội</h3>
          <ul className="space-y-2">
            <li>Facebook</li>
            <li>Instagram</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Nhận tin</h3>
          <input
            type="email"
            placeholder="Nhập email..."
            className="w-full px-3 py-2 rounded border"
          />
        </div>

      </div>

      <p className="text-center mt-8 text-sm opacity-70">
        © 2026 NextGen. All rights reserved.
      </p>
    </footer>
  );
}