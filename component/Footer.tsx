// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-dark text-white py-3 mt-auto">
      <div className="container text-center">
        <p className="mb-0">
          © {new Date().getFullYear()} ลิขสิทธิ์โดย pipibluu suenami. All rights reserved.
        </p>
      </div>
    </footer>
  );
}