// app/page.tsx
import Navbar from '@/component/Navbar';
import Footer from '@/component/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow-1">
        <div className="container py-5">
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="display-4 mb-4">ยินดีต้อนรับสู่เว็บไซต์ของเรา</h1>
              <p className="lead">
                นี่คือหน้าแรกของเว็บไซต์ คุณสามารถเริ่มต้นปรับแต่งเนื้อหาได้ที่นี่
              </p>
            </div>
          </div>
          
          <div className="row mt-5">
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">การ์ด 1</h5>
                  <p className="card-text">
                    เนื้อหาตัวอย่างสำหรับการ์ดที่ 1
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">การ์ด 2</h5>
                  <p className="card-text">
                    เนื้อหาตัวอย่างสำหรับการ์ดที่ 2
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">การ์ด 3</h5>
                  <p className="card-text">
                    เนื้อหาตัวอย่างสำหรับการ์ดที่ 3
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}