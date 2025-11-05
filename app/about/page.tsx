// app/about/page.tsx
'use client';
import Navbar from '@/component/Navbar';
import Footer from '@/component/Footer';

export default function About() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow-1">
        {/* Hero Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #99c0ffff 100%)',
          padding: '100px 0 80px'
        }}>
          <div className="container text-center text-white">
            <h1 className="display-3 fw-bold mb-3" style={{
              textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
            }}>
              เกี่ยวกับเรา
            </h1>
            <p className="lead" style={{
              fontSize: '1.3rem',
              textShadow: '1px 1px 4px rgba(0,0,0,0.2)'
            }}>
              ทำความรู้จักกับทีมงานและวิสัยทัศน์ของเรา
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div style={{ background: '#f8f9fa', padding: '80px 0' }}>
          <div className="container">
            {/* Story Section */}
            <div className="row align-items-center mb-5">
              <div className="col-md-6 mb-4 mb-md-0">
                <div style={{
                  width: '100%',
                  height: '400px',
                  background: 'linear-gradient(135deg, #fffeaaff 0%, #f7ffcbff 100%)',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '8rem',
                  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
                }}>
                  🌟
                </div>
              </div>
              <div className="col-md-6">
                <h2 className="fw-bold mb-4" style={{ color: '#2d3748', fontSize: '2.5rem' }}>
                  เรื่องราวของเรา
                </h2>
                <p style={{ color: '#718096', fontSize: '1.1rem', lineHeight: '1.8' }}>
                  เราเป็นทีมที่มีความมุ่งมั่นในการสร้างสรรค์สิ่งที่ดีที่สุดให้กับลูกค้า 
                  ด้วยประสบการณ์และความเชี่ยวชาญในด้านเทคโนโลยี เราพร้อมที่จะช่วยให้
                  ธุรกิจของคุณเติบโตและประสบความสำเร็จ
                </p>
                <p style={{ color: '#718096', fontSize: '1.1rem', lineHeight: '1.8' }}>
                  ความพึงพอใจของลูกค้าคือเป้าหมายสูงสุดของเรา เราใส่ใจในทุกรายละเอียด
                  และมุ่งมั่นที่จะส่งมอบผลงานที่มีคุณภาพเกินความคาดหวัง
                </p>
              </div>
            </div>

            {/* Values Section */}
            <div className="text-center mb-5 mt-5 pt-5">
              <h2 className="fw-bold mb-5" style={{ color: '#2d3748', fontSize: '2.5rem' }}>
                คุณค่าของเรา
              </h2>
              <div className="row g-4">
                <div className="col-md-3 col-sm-6">
                  <div className="p-4">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      margin: '0 auto 20px',
                      boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)'
                    }}>
                      🎯
                    </div>
                    <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>ความเป็นเลิศ</h5>
                    <p style={{ color: '#718096' }}>
                      มุ่งมั่นสร้างสรรค์ผลงานที่ดีที่สุด
                    </p>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="p-4">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      margin: '0 auto 20px',
                      boxShadow: '0 5px 15px rgba(240, 147, 251, 0.3)'
                    }}>
                      💡
                    </div>
                    <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>นวัตกรรม</h5>
                    <p style={{ color: '#718096' }}>
                      คิดค้นและพัฒนาอย่างต่อเนื่อง
                    </p>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="p-4">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      margin: '0 auto 20px',
                      boxShadow: '0 5px 15px rgba(79, 172, 254, 0.3)'
                    }}>
                      🤝
                    </div>
                    <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>ความร่วมมือ</h5>
                    <p style={{ color: '#718096' }}>
                      ทำงานเป็นทีมเพื่อเป้าหมายเดียวกัน
                    </p>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="p-4">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      margin: '0 auto 20px',
                      boxShadow: '0 5px 15px rgba(250, 112, 154, 0.3)'
                    }}>
                      ❤️
                    </div>
                    <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>ความใส่ใจ</h5>
                    <p style={{ color: '#718096' }}>
                      ใส่ใจในทุกรายละเอียดของงาน
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Section */}
            <div className="text-center mt-5 pt-5">
              <h2 className="fw-bold mb-5" style={{ color: '#2d3748', fontSize: '2.5rem' }}>
                ทีมงานของเรา
              </h2>
              <div className="row g-4 justify-content-center">
                <div className="col-md-4 col-sm-6">
                  <div className="card border-0 shadow-lg" style={{
                    borderRadius: '20px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <div className="card-body p-4">
                      <div style={{
                        width: '120px',
                        height: '120px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        margin: '0 auto 20px',
                        boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)'
                      }}>
                        👨‍💼
                      </div>
                      <h5 className="fw-bold mb-2" style={{ color: '#2d3748' }}>นาย A</h5>
                      <p className="text-muted mb-3">CEO & Founder</p>
                      <p style={{ color: '#718096', fontSize: '0.95rem' }}>
                        ผู้นำทีมด้วยวิสัยทัศน์และประสบการณ์กว่า 10 ปี
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 col-sm-6">
                  <div className="card border-0 shadow-lg" style={{
                    borderRadius: '20px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <div className="card-body p-4">
                      <div style={{
                        width: '120px',
                        height: '120px',
                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        margin: '0 auto 20px',
                        boxShadow: '0 5px 15px rgba(240, 147, 251, 0.3)'
                      }}>
                        👩‍💻
                      </div>
                      <h5 className="fw-bold mb-2" style={{ color: '#2d3748' }}>นางสาว B</h5>
                      <p className="text-muted mb-3">Lead Developer</p>
                      <p style={{ color: '#718096', fontSize: '0.95rem' }}>
                        ผู้เชี่ยวชาญด้านการพัฒนาและเทคโนโลยี
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 col-sm-6">
                  <div className="card border-0 shadow-lg" style={{
                    borderRadius: '20px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <div className="card-body p-4">
                      <div style={{
                        width: '120px',
                        height: '120px',
                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        margin: '0 auto 20px',
                        boxShadow: '0 5px 15px rgba(79, 172, 254, 0.3)'
                      }}>
                        🎨
                      </div>
                      <h5 className="fw-bold mb-2" style={{ color: '#2d3748' }}>นาย C</h5>
                      <p className="text-muted mb-3">Creative Designer</p>
                      <p style={{ color: '#718096', fontSize: '0.95rem' }}>
                        ออกแบบสร้างสรรค์ด้วยความคิดที่แปลกใหม่
                      </p>
                    </div>
                  </div>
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