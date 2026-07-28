import React, { useState, useRef } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('recommend');
  const [userInfo, setUserInfo] = useState({ weight: '', height: '', age: '' });
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (mode) => {
    setLoading(true);
    setResult('');

    let payload = {};
    if (mode === 'recommend') {
      if (!userInfo.weight || !userInfo.height || !userInfo.age) {
        alert('모든 신체 정보를 입력해 주세요.');
        setLoading(false);
        return;
      }
      payload = userInfo;
    } else if (mode === 'vision') {
      if (!selectedImage) {
        alert('운동기구 사진을 촬영하거나 업로드해 주세요.');
        setLoading(false);
        return;
      }
      payload = { imageBase64: selectedImage };
    }

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, payload }),
      });

      const data = await response.json();
      if (response.ok) {
        setResult(data.text);
      } else {
        setResult(`오류 발생: ${data.error}`);
      }
    } catch (err) {
      setResult('요청을 처리하는 중 통신 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', fontSize: '1.5rem', marginBottom: '20px' }}>🏋️ AI 맞춤 운동 & 운동기구 도우미</h1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={() => { setActiveTab('recommend'); setResult(''); }}
          style={{ flex: 1, padding: '12px', backgroundColor: activeTab === 'recommend' ? '#0070f3' : '#eee', color: activeTab === 'recommend' ? '#fff' : '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          맞춤 운동 추천
        </button>
        <button 
          onClick={() => { setActiveTab('vision'); setResult(''); }}
          style={{ flex: 1, padding: '12px', backgroundColor: activeTab === 'vision' ? '#0070f3' : '#eee', color: activeTab === 'vision' ? '#fff' : '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          운동기구 카메라 인식
        </button>
      </div>

      {activeTab === 'recommend' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>체중 (kg): </label>
            <input type="number" name="weight" value={userInfo.weight} onChange={handleInputChange} placeholder="예: 70" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>키 (cm): </label>
            <input type="number" name="height" value={userInfo.height} onChange={handleInputChange} placeholder="예: 175" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>연령 (세): </label>
            <input type="number" name="age" value={userInfo.age} onChange={handleInputChange} placeholder="예: 25" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
          </div>
          <button onClick={() => handleSubmit('recommend')} disabled={loading} style={{ padding: '12px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
            {loading ? 'AI 분석 중...' : '맞춤 운동 추천받기'}
          </button>
        </div>
      )}

      {activeTab === 'vision' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
          <input 
            type="file" 
            accept="image/*" 
            capture="environment" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            style={{ display: 'none' }} 
          />
          <button onClick={() => fileInputRef.current.click()} style={{ width: '100%', padding: '12px', backgroundColor: '#17a2b8', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
            📷 사진 촬영 또는 이미지 업로드
          </button>

          {selectedImage && (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <img src={selectedImage} alt="선택한 운동기구" style={{ maxWidth: '100%', maxHeight: '250px', borderRadius: '8px', border: '1px solid #ddd' }} />
            </div>
          )}

          <button onClick={() => handleSubmit('vision')} disabled={loading || !selectedImage} style={{ width: '100%', padding: '12px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
            {loading ? '기구 분석 중...' : '운동기구 분석하기'}
          </button>
        </div>
      )}

      {result && (
        <div style={{ marginTop: '24px', padding: '16px', backgroundColor: '#f8f9fa', borderLeft: '4px solid #0070f3', borderRadius: '6px', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#0070f3' }}>분석 결과</h3>
          <p style={{ margin: 0 }}>{result}</p>
        </div>
      )}
    </div>
  );
}
