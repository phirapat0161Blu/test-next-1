import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container-fluid">
        {/* โลโก้แบบ Weverse */}
        <Link 
          href="/" 
        className="navbar-brand"
        style={{
            fontFamily: `'Pacifico', cursive`, // ฟ้อนต์ลายมือ
            fontSize: '1.8rem',
            color: '#000000ff',
            textTransform: 'lowercase',
            letterSpacing: '-1px', // ตัวติดกันแบบโลโก้
          }}
        >
            WE ARE APP
        </Link>

        {/* ปุ่ม Toggle สำหรับมือถือ */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* เมนูชิดขวา */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link href="/" className="nav-link active">
                หน้าแรก
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/about" className="nav-link">
                เกี่ยวกับเรา
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/contact" className="nav-link">
                ติดต่อเรา
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
