'use client';  // 페이지 상단에 추가! (뒤로가기 버튼 때문에 필요)

import { use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import it1 from '../posts/it-1';

const posts = {
  'it-1': it1,
  // 'it-2': it2,  // it-2.js를 만들었으면 여기도 추가
  // 'it-3': it3,
};

export default function ItPostDetail({ params }) {
    const { slug } = use(params);  // 수정 포인트! use(params)로 언랩!
    const post = posts[slug];
    const router = useRouter(); // 뒤로가기용 훅
  
    if (!post) {
      return (
        <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
          <h1 className="text-3xl">존재하지 않는 글입니다.</h1>
        </main>
      );
    }
  
    return (
      <main className="min-h-screen bg-gray-900 text-white p-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl font-bold text-yellow-400 drop-shadow-md">{post.title}</h1>
          <p className="text-lg whitespace-pre-wrap text-gray-300">{post.content}</p>
  
          {/* 버튼 2개 추가 */}
          <div className="flex space-x-4 mt-10">
            <button
              onClick={() => router.back()}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl transition border-2 border-gray-500 hover:border-red-400"
            >
              ← 뒤로가기
            </button>
  
            <Link href="/">
              <button
                className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl transition border-2 border-yellow-600 hover:border-yellow-400"
              >
                🏠 홈으로
              </button>
            </Link>
          </div>
        </div>
      </main>
    );
  }