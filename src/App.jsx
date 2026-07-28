import React, { useState, useRef } from 'react';

export default function App() {
  const [userInfo, setUserInfo] = useState({ age: '', height: '', weight: '' });
  const [selectedImage, setSelectedImage] = useState(null);
  
  const [recommendation, setRecommendation] = useState('');
  const [equipmentInfo, setEquipmentInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const getFitnessRecommendation = async (e) => {
    e.preventDefault();
    if (!userInfo.age || !userInfo.height || !userInfo.weight) {
      alert("모든 신체 정보를 입력해주세요.");
      return;
    }

    setLoading(true);
    setRecommendation('');

    const prompt = `
      사용자 정보:
      - 연령: ${userInfo.age}세
      - 키: ${userInfo.height}cm
      - 체중: ${userInfo.weight}kg

      위 신체 정보를 바탕으로 이 사용자에게 가장 적합한 운동 루틴을 추천해줘.
      다음 내용을 포함해줘:
      1. 추천 운동 종목 및 적절한 횟수/세트 수
      2. 운동 시 주의해야 할 점
      3. 주당 권장 운동 빈도
      마크다운 형식으로 보기 좋게 정리해줘.
    `;

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setRecommendation(data.text);
    } catch (err) {
      alert("추천을 불러오는 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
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

  const analyzeEquipment = async () => {
    if (!selectedImage) {
      alert("운동기구 사진을 촬영하거나 선택해주세요.");
      return;
    }

    setLoading(true);
    setEquipmentInfo('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: selectedImage }),
      });
      const data = await response.json();
      setEquipmentInfo(data.text);
    } catch (err) {
      alert("운동기구를 분석하는 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '24px', backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', color: '#1a1a1a', marginBottom: '24px' }}>🏋️ AI 피트니스 코치</h1>

      {/* 섹션 1: 신체 정보 입력 및 추천 */}
      <section style={{ border: '1px solid #e1e4e8', padding: '20px', borderRadius: '10px', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.2rem', marginTop: 0 }}>1. 맞춤 운동 추천받기</h2>
        <form onSubmit={getFitnessRecommendation}>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'inline-block', width: '60px' }}>연령: </label>
            <input type="number" name="age" value={userInfo.age} onChange={handleInputChange} placeholder="예: 25" style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc' }} required /> 세
          </div>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'inline-block', width: '60px' }}>키: </label>
            <input type="number" name="height" value={userInfo.height} onChange={handleInputChange} placeholder="예: 175" style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc' }} required /> cm
          </div>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'inline-block', width: '60px' }}>체중: </label>
            <input type="number" name="weight" value={userInfo.weight} onChange={handleInputChange} placeholder="예: 70" style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc' }} required /> kg
          </div>
          <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', backgroundColor: '#0070f3', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>
            운동 추천받기
          </button>
        </form>

        {recommendation && (
          <div style={{ marginTop: '16px', backgroundColor: '#f6f8fa', padding: '14px', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>💡 추천 운동 루틴</h3>
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem', lineHeight: '1.5' }}>{recommendation}</pre>
          </div>
        )}
      </section>

      {/* 섹션 2: 운동기구 카메라 인식 */}
      <section style={{ border: '1px solid #e1e4e8', padding: '20px', borderRadius: '10px' }}>
        <h2 style={{ fontSize: '1.2rem', marginTop: 0 }}>2. 운동기구 인식 및 효과 확인</h2>
        <input 
          type="file" 
          accept="image/*" 
          capture="environment" 
          onChange={handleImageChange}
          ref={fileInputRef}
          style={{ marginBottom: '12px', width: '100%' }}
        />
        
        {selectedImage && (
          <div style={{ marginBottom: '12px', textAlign: 'center' }}>
            <img src={selectedImage} alt="선택한 운동기구" style={{ maxWidth: '100%', maxHeight: '220px', borderRadius: '8px' }} />
          </div>
        )}

        <button onClick={analyzeEquipment} disabled={!selectedImage || loading} style={{ width: '100%', padding: '10px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
          운동기구 분석하기
        </button>

        {equipmentInfo && (
          <div style={{ marginTop: '16px', backgroundColor: '#f6f8fa', padding: '14px', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>🔍 기구 정보 및 운동 효과</h3>
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem', lineHeight: '1.5' }}>{equipmentInfo}</pre>
          </div>
        )}
      </section>

      {loading && <p style={{ color: '#0070f3', fontWeight: 'bold', textAlign: 'center', marginTop: '16px' }}>AI가 정보를 분석 중입니다...</p>}
    </div>
  );
}