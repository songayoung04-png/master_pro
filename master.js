// app/page.js (Next.js App Router 기준)
"use client";

import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, ExternalLink, Zap, Target, Layout } from 'lucide-react';

export default function PromptMaster() {
  // --- 상태 관리 ---
  const [input, setInput] = useState("");
  const [stage, setStage] = useState("idle"); // idle, modal, result
  const [options, setOptions] = useState({ channel: '인스타그램', target: 'MZ세대' });
  const [sliders, setSliders] = useState({ tone: 50, creativity: 50 });
  const [finalPrompt, setFinalPrompt] = useState("");

  // --- 프롬프트 엔진 로직 ---
  const assemblePrompt = () => {
    const { tone, creativity } = sliders;
    let toneText = tone > 70 ? "친근하고 감각적인 말투" : tone < 30 ? "격식 있고 전문적인 비즈니스 문체" : "자연스러운 표준 문체";
    let creativeText = creativity > 50 ? "파격적인 헤드라인과 풍부한 비유 사용" : "실제 혜택과 팩트 중심의 논리적 서술";

    const prompt = `너는 10년 차 카피라이터야.
[주제]: ${input}
[채널]: ${options.channel}
[타겟]: ${options.target}
[지시]: 1. ${toneText}로 작성해줘. 2. ${creativeText}. 3. PAS(Problem-Agitation-Solution) 구조를 지켜줘.
이 조건에 맞춰서 ${options.channel} 전용 홍보 문구를 만들어줘.`;
    
    setFinalPrompt(prompt);
  };

  // 슬라이더 변경 시마다 프롬프트 실시간 갱신
  useEffect(() => { if (input) assemblePrompt(); }, [sliders, options]);

  // --- 실행 함수 ---
  const handleExport = (platform) => {
    const encoded = encodeURIComponent(finalPrompt);
    const urls = {
      gpt: `https://chatgpt.com/?q=${encoded}`,
      claude: `https://claude.ai/new`, // 클립보드 복사 병행 필요
      gemini: `https://gemini.google.com/app?q=${encoded}`
    };
    if (platform === 'claude') navigator.clipboard.writeText(finalPrompt);
    window.open(urls[platform], '_blank');
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* 헤더 */}
        <header className="mb-12 flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg"><Zap size={24} fill="white" /></div>
          <h1 className="text-2xl font-black tracking-tighter">PROMPT MASTER</h1>
        </header>

        {/* 메인 입력창 */}
        <section className="mb-12">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition"></div>
            <div className="relative bg-[#1E1E1E] border border-white/10 p-2 rounded-xl flex">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="홍보할 아이디어를 입력하세요 (예: 유기농 강아지 간식)"
                className="bg-transparent flex-1 p-4 outline-none text-lg"
              />
              <button 
                onClick={() => { if(input) setStage('result'); assemblePrompt(); }}
                className="bg-indigo-600 hover:bg-indigo-500 px-6 rounded-lg font-bold transition flex items-center gap-2"
              >
                <Sparkles size={18} /> 설계 시작
              </button>
            </div>
          </div>
        </section>

        {stage === 'result' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* 왼쪽: 컨트롤 패널 */}
            <div className="space-y-6 bg-[#1E1E1E] p-8 rounded-2xl border border-white/5">
              <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 uppercase tracking-widest"><Target size={16} /> Dynamic Tuning</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs text-gray-400 mb-2 block">톤앤매너 (전문적 ↔ 친근함)</label>
                  <input type="range" className="w-full accent-indigo-500" value={sliders.tone} onChange={(e) => setSliders({...sliders, tone: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-2 block">창의성 (사실중심 ↔ 상상력)</label>
                  <input type="range" className="w-full accent-indigo-500" value={sliders.creativity} onChange={(e) => setSliders({...sliders, creativity: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <select 
                  className="bg-[#2A2A2A] p-3 rounded-xl border border-white/10 text-sm outline-none"
                  onChange={(e) => setOptions({...options, channel: e.target.value})}
                >
                  <option>인스타그램</option><option>네이버 블로그</option><option>상세페이지</option>
                </select>
                <select 
                  className="bg-[#2A2A2A] p-3 rounded-xl border border-white/10 text-sm outline-none"
                  onChange={(e) => setOptions({...options, target: e.target.value})}
                >
                  <option>MZ세대</option><option>직장인</option><option>자영업자</option>
                </select>
              </div>
            </div>

            {/* 오른쪽: 결과 미리보기 및 실행 */}
            <div className="bg-indigo-600/5 p-8 rounded-2xl border border-indigo-500/20 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-2"><Layout size={16} /> Real-time Preview</h3>
                <button onClick={() => navigator.clipboard.writeText(finalPrompt)} className="text-gray-400 hover:text-white transition"><Copy size={18} /></button>
              </div>
              <div className="flex-1 text-gray-300 text-sm leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5 font-mono">
                {finalPrompt}
              </div>
              
              <div className="grid grid-cols-3 gap-2 mt-6">
                <button onClick={() => handleExport('gpt')} className="bg-[#212121] p-3 rounded-xl hover:bg-white/10 transition text-[10px] font-bold border border-white/5 text-center">ChatGPT</button>
                <button onClick={() => handleExport('claude')} className="bg-[#212121] p-3 rounded-xl hover:bg-white/10 transition text-[10px] font-bold border border-white/5 text-center">Claude</button>
                <button onClick={() => handleExport('gemini')} className="bg-[#212121] p-3 rounded-xl hover:bg-white/10 transition text-[10px] font-bold border border-white/5 text-center">Gemini</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}