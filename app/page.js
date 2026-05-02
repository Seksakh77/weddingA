"use client";
import { useState, useRef } from 'react';

export default function WeddingInvite({ searchParams }) {
  // ១. ចាប់យកឈ្មោះភ្ញៀវពី Link (?name=...)
  const name = searchParams.name || "ភ្ញៀវកិត្តិយស";
  const [isOpened, setIsOpened] = useState(false);
  const audioRef = useRef(null);

  const openInvite = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed", e));
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'radial-gradient(circle, #fff5f5 0%, #fed7e1 100%)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      fontFamily: 'Khmer OS Battambang, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* ២. ផ្នែកបទចម្រៀង (អ្នកត្រូវប្តូរឈ្មោះឯកសារក្នុង GitHub ទៅជា music.m4a ឱ្យដូចក្នុង src នេះ) */}
      <audio ref={audioRef} loop>
        <source src="/music.m4a" type="audio/mp4" />
      </audio>

      {/* ៣. ផ្កាធ្លាក់ (CSS Animation) */}
      <style jsx>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
        .flower { position: absolute; top: -10%; animation: fall 7s linear infinite; z-index: 1; pointer-events: none; font-size: 25px; }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
      `}</style>
      
      <div className="flower" style={{ left: '10%', animationDelay: '0s' }}>🌸</div>
      <div className="flower" style={{ left: '30%', animationDelay: '2s' }}>🌺</div>
      <div className="flower" style={{ left: '60%', animationDelay: '4s' }}>🌸</div>
      <div className="flower" style={{ left: '85%', animationDelay: '1s' }}>🌼</div>

      {!isOpened ? (
        /* ៤. ប៊ូតុងចុចបើកធៀបការ */
        <div style={{ zIndex: 10, textAlign: 'center' }}>
           <div style={{ fontSize: '60px', marginBottom: '20px' }}>💌</div>
           <button 
            onClick={openInvite}
            style={{ 
              padding: '18px 35px', fontSize: '1.3rem', backgroundColor: '#d4af37', 
              color: 'white', border: 'none', borderRadius: '50px', cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(212, 175, 55, 0.5)', transition: '0.3s'
            }}>
            បើកធៀបការអញ្ជើញ
          </button>
        </div>
      ) : (
        /* ៥. ផ្ទាំងធៀបការឌីជីថល */
        <div style={{ 
          animation: 'fadeIn 1.2s ease-out',
          backgroundColor: 'rgba(255, 255, 255, 0.98)', 
          padding: '50px 30px', 
          borderRadius: '25px', 
          border: '6px double #d4af37', 
          maxWidth: '420px', 
          width: '90%',
          boxShadow: '0 25px 60px rgba(0,0,0,0.15)',
          zIndex: 10,
          position: 'relative'
        }}>
          <p style={{ color: '#d4af37', fontSize: '1.1rem', letterSpacing: '1px' }}>༺ សិរីសួស្តីជ័យមង្គល ༻</p>
          <h2 style={{ color: '#666', marginTop: '15px', fontSize: '1.2rem' }}>សូមគោរពអញ្ជើញ</h2>
          
          <h1 style={{ fontSize: '2.5rem', margin: '20px 0', color: '#b22222', fontWeight: 'bold' }}>
            {name}
          </h1>

          <div style={{ margin: '25px 0' }}>
            <p style={{ fontSize: '1.1rem' }}>ចូលរួមក្នុងពិធីសិរីសួស្តីជ័យមង្គល</p>
            <p style={{ fontSize: '1rem', margin: '10px 0' }}>របស់កូនប្រុសកូនស្រីយើងខ្ញុំ</p>
            <div style={{ margin: '20px 0' }}>
               <h3 style={{ color: '#d4af37', fontSize: '1.8rem', margin: '5px 0' }}>សិក្សា ❤️️ ជាតា</h3>
            </div>
          </div>

          <div style={{ background: '#fff9f9', padding: '20px', borderRadius: '15px', border: '1px dashed #d4af37', margin: '20px 0' }}>
            <p style={{ fontWeight: 'bold', color: '#b22222', fontSize: '1.1rem' }}>ថ្ងៃសៅរ៍ ទី២០ ខែឧសភា ឆ្នាំ២០២៦</p>
            <p style={{ fontSize: '1rem', color: '#555', marginTop: '5px' }}>វេលាម៉ោង ៤:០០ រសៀល តទៅ</p>
          </div>

          <p style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>វត្តមានរបស់លោកអ្នកគឺជាកិត្តិយសដ៏ខ្ពង់ខ្ពស់សម្រាប់យើងខ្ញុំ!</p>
          
          <div style={{ marginTop: '25px', fontSize: '25px' }}>🌺 🌹 🌼</div>
        </div>
      )}
    </div>
  );
        }
        
