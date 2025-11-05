// app/contact/page.tsx
'use client';
import Navbar from '@/component/Navbar';
import Footer from '@/component/Footer';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // ในที่นี้คุณสามารถส่งข้อมูลไปยัง API ได้
    console.log('Form submitted:', formData);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Navbar />
      
      <main className="flex-grow-1">
        {/* Hero Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '100px 0 80px'
        }}>
          <div className="container text-center text-white">
            <h1 className="display-3 fw-bold mb-3" style={{
              textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
            }}>
              ติดต่อเรา
            </h1>
            <p className="lead" style={{
              fontSize: '1.3rem',
              textShadow: '1px 1px 4px rgba(0,0,0,0.2)'
            }}>
              เรายินดีรับฟังความคิดเห็นและข้อเสนอแนะจากคุณ
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div style={{ background: '#f8f9fa', padding: '80px 0' }}>
          <div className="container">
            <div className="row g-5">
              {/* Contact Info */}
              <div className="col-lg-4">
                <div>
                  <h3 className="fw-bold mb-4" style={{ color: '#2d3748' }}>
                    ข้อมูลติดต่อ
                  </h3>
                  
                  <div className="mb-4">
                    <div className="d-flex align-items-start mb-3">
                      <div style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        marginRight: '15px',
                        flexShrink: 0
                      }}>
                        📍
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#2d3748' }}>ที่อยู่</h6>
                        <p style={{ color: '#718096', margin: 0 }}>
                          123 ถนนตัวอย่าง<br />
                          แขวง/ตำบล อำเภอ<br />
                          กรุงเทพฯ 10100
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex align-items-start mb-3">
                      <div style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        marginRight: '15px',
                        flexShrink: 0
                      }}>
                        📞
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#2d3748' }}>โทรศัพท์</h6>
                        <p style={{ color: '#718096', margin: 0 }}>
                          02-123-4567<br />
                          089-123-4567
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex align-items-start mb-3">
                      <div style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        marginRight: '15px',
                        flexShrink: 0
                      }}>
                        ✉️
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#2d3748' }}>อีเมล</h6>
                        <p style={{ color: '#718096', margin: 0 }}>
                          info@example.com<br />
                          support@example.com
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex align-items-start">
                      <div style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        marginRight: '15px',
                        flexShrink: 0
                      }}>
                        🕐
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#2d3748' }}>เวลาทำการ</h6>
                        <p style={{ color: '#718096', margin: 0 }}>
                          จันทร์ - ศุกร์: 09:00 - 18:00<br />
                          เสาร์ - อาทิตย์: ปิดทำการ
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="col-lg-8">
                <div className="card border-0 shadow-lg" style={{
                  borderRadius: '20px',
                  padding: '40px'
                }}>
                  <h3 className="fw-bold mb-4" style={{ color: '#2d3748' }}>
                    ส่งข้อความถึงเรา
                  </h3>
                  
                  {submitted && (
                    <div className="alert alert-success mb-4" style={{
                      borderRadius: '12px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
                    }}>
                      <strong>✓ ส่งข้อความสำเร็จ!</strong> เราจะติดต่อกลับโดยเร็วที่สุด
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-bold" style={{ color: '#2d3748' }}>
                          ชื่อ-นามสกุล *
                        </label>
                        <input 
                          type="text" 
                          className="form-control form-control-lg"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          style={{
                            borderRadius: '12px',
                            border: '2px solid #e2e8f0',
                            padding: '12px 20px'
                          }}
                          placeholder="กรอกชื่อของคุณ"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-bold" style={{ color: '#2d3748' }}>
                          อีเมล *
                        </label>
                        <input 
                          type="email" 
                          className="form-control form-control-lg"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          style={{
                            borderRadius: '12px',
                            border: '2px solid #e2e8f0',
                            padding: '12px 20px'
                          }}
                          placeholder="example@email.com"
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-bold" style={{ color: '#2d3748' }}>
                          หัวข้อ *
                        </label>
                        <input 
                          type="text" 
                          className="form-control form-control-lg"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          style={{
                            borderRadius: '12px',
                            border: '2px solid #e2e8f0',
                            padding: '12px 20px'
                          }}
                          placeholder="หัวข้อที่ต้องการติดต่อ"
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-bold" style={{ color: '#2d3748' }}>
                          ข้อความ *
                        </label>
                        <textarea 
                          className="form-control form-control-lg"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          style={{
                            borderRadius: '12px',
                            border: '2px solid #e2e8f0',
                            padding: '12px 20px'
                          }}
                          placeholder="พิมพ์ข้อความของคุณที่นี่..."
                        />
                      </div>
                      <div className="col-12">
                        <button 
                          type="submit" 
                          className="btn btn-lg px-5 py-3"
                          style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #8ebdffff 100%)',
                            border: 'none',
                            borderRadius: '12px',
                            color: 'white',
                            fontWeight: '600',
                            boxShadow: '0 5px 15px rgba(102, 126, 234, 0.4)',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.5)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.4)';
                          }}
                        >
                          📤 ส่งข้อความ
                        </button>
                      </div>
                    </div>
                  </form>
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