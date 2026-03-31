"use client";
import React, { useState } from 'react';

// 임시 가짜 데이터 (나중에 Supabase DB와 진짜 연결될 부분)
const machines = [
  { id: 'MCT-1-01', type: 'MCT', factory: '1공장', status: '가동중', operator: '홍길동', product: '하우징-A', rate: 92, target: 1000, current: 920, spindle: 6000, feed: 1200 },
  { id: 'DC-2-01', type: 'DC', factory: '2공장', status: '가동중', operator: '김철수', product: '커버-B', rate: 85, target: 500, current: 425, temp: 680, pressure: 120 },
];

const molds = [
  { id: 'MOLD-001', product: '하우징-A', limit: 100000, current: 98500, remain: 1500, status: '점검요망' },
  { id: 'MOLD-002', product: '커버-B', limit: 80000, current: 80500, remain: -500, status: '교체/오버홀' },
  { id: 'MOLD-003', product: '브라켓-C', limit: 50000, current: 12000, remain: 38000, status: '정상' },
];

export default function MESDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMachine, setSelectedMachine] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 font-sans">
      {/* 1. 헤더 및 탭 메뉴 */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-blue-400 tracking-tight">현장 통합 관제탑 (MES)</h1>
          <div className="flex space-x-4 mt-4">
            <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-lg font-bold transition ${activeTab === 'dashboard' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}>📊 실시간 관제탑</button>
            <button onClick={() => setActiveTab('mold')} className={`px-4 py-2 rounded-lg font-bold transition ${activeTab === 'mold' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}>🔧 금형 수명 관리</button>
          </div>
        </div>
        <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
          <label className="text-sm text-gray-400 mr-2">조회 일자:</label>
          <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="bg-gray-700 text-white border-none rounded p-1 outline-none" />
        </div>
      </div>

      {/* 2. 메인 화면 전환 */}
      {activeTab === 'dashboard' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {machines.map((mac) => (
            <div key={mac.id} onClick={() => setSelectedMachine(mac)} className="bg-gray-800 p-4 rounded-xl border border-gray-700 cursor-pointer hover:border-blue-500 hover:shadow-lg transition flex flex-col items-center justify-center">
              <div className="text-xs text-gray-400 mb-1">{mac.factory}</div>
              <div className="text-xl font-bold text-white mb-2">{mac.id}</div>
              <div className="text-sm text-green-400 font-bold mb-2">가동률: {mac.rate}%</div>
              <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full" style={{ width: `${mac.rate}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-700 text-gray-300">
              <tr><th className="p-4">금형번호</th><th className="p-4">적용품명</th><th className="p-4">권장 한계타수</th><th className="p-4">현재 누적타수</th><th className="p-4">잔여 타수</th><th className="p-4">상태</th></tr>
            </thead>
            <tbody>
              {molds.map((mold) => (
                <tr key={mold.id} className="border-t border-gray-700 hover:bg-gray-750">
                  <td className="p-4 font-bold">{mold.id}</td><td className="p-4">{mold.product}</td><td className="p-4">{mold.limit.toLocaleString()}</td><td className="p-4">{mold.current.toLocaleString()}</td><td className="p-4">{mold.remain.toLocaleString()}</td>
                  <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold text-white ${mold.remain <= 0 ? 'bg-red-500' : mold.remain <= 5000 ? 'bg-yellow-500' : 'bg-green-500'}`}>{mold.remain <= 0 ? '🔴 교체/오버홀' : mold.remain <= 5000 ? '🟡 점검요망' : '🟢 정상'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 3. 상세 정보 팝업창 */}
      {selectedMachine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4">
          <div className="bg-gray-800 border border-gray-600 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            <div className="sticky top-0 bg-gray-800 p-6 border-b border-gray-700 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-blue-400">{selectedMachine.id} 상세 현황 <span className="text-sm text-gray-400 ml-2">({selectedDate} 기준)</span></h2>
              <button onClick={() => setSelectedMachine(null)} className="text-gray-400 hover:text-white text-3xl font-bold">&times;</button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg"><p className="text-sm text-gray-400">작업자</p><p className="text-lg font-bold">{selectedMachine.operator}</p></div>
                <div className="bg-gray-700 p-4 rounded-lg"><p className="text-sm text-gray-400">생산품명</p><p className="text-lg font-bold">{selectedMachine.product}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg"><p className="text-sm text-gray-400">생산 실적 (현재/목표)</p><p className="text-2xl font-bold text-green-400">{selectedMachine.current} <span className="text-lg text-white">/ {selectedMachine.target} 개</span></p></div>
                <div className="bg-gray-700 p-4 rounded-lg"><p className="text-sm text-gray-400">달성률</p><p className="text-2xl font-bold text-blue-400">{selectedMachine.rate}%</p></div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-2">실시간 공정 데이터</p>
                {selectedMachine.type === 'MCT' ? (
                  <div className="grid grid-cols-2 gap-2 text-lg"><p>⚙️ 스핀들: <span className="text-yellow-400 font-bold">{selectedMachine.spindle} RPM</span></p><p>🔪 피드: <span className="text-yellow-400 font-bold">{selectedMachine.feed} mm/min</span></p></div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 text-lg"><p>🔥 용탕온도: <span className="text-red-400 font-bold">{selectedMachine.temp} ℃</span></p><p>💥 사출압력: <span className="text-red-400 font-bold">{selectedMachine.pressure} Mpa</span></p></div>
                )}
              </div>
            </div>
            <div className="sticky bottom-0 bg-gray-800 p-4 border-t border-gray-700 text-right z-10">
              <button onClick={() => setSelectedMachine(null)} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg">닫기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}