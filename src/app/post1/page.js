'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';  


const posts = [
  { slug: 'criminal', title: '⚔️ 형사' },
  { slug: 'it', title: '🛡️ IT' },
  { slug: 'civil', title: '🔥 민사' },
];

export default function BlogList() {
  const router = useRouter(); 

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-10">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-yellow-400 drop-shadow-md tracking-widest">
          🎮 사건별 시작하기
        </h1>
        <p className="text-gray-300 text-lg">
          사건의 시작
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
          {posts.map((post) => (
            <Link href={`/post1/${post.slug}`} key={post.slug}>
              <div className="cursor-pointer transform hover:scale-105 transition duration-300 bg-gray-700 rounded-2xl shadow-lg p-6 border-2 border-yellow-500 hover:border-red-500">
                <h2 className="text-2xl font-bold text-white mb-2">{post.title}</h2>
                <p className="text-sm text-gray-300">글 목록 보기</p>
              </div>
            </Link>
          ))}
        </div>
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
