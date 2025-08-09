'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';  


const itPosts = [
  { slug: 'it-1', title: 'IT 사건 1' },
  { slug: 'it-2', title: 'IT 사건 2' },
  { slug: 'it-3', title: 'IT 사건 3' },
  { slug: 'it-4', title: 'IT 사건 4' },
  { slug: 'it-5', title: 'IT 사건 5' },
  { slug: 'it-6', title: 'IT 사건 6' },
  { slug: 'it-7', title: 'IT 사건 7' },
  { slug: 'it-8', title: 'IT 사건 8' },
  { slug: 'it-9', title: 'IT 사건 9' },
  { slug: 'it-10', title: 'IT 사건 10' },
];

export default function ItPostList() {
  const router = useRouter(); 
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-10">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-yellow-400 drop-shadow-md text-center">
          🛡️ IT 사건 목록
        </h1>
        <div className="space-y-4 mt-10">
          {itPosts.map((post) => (
            <Link key={post.slug} href={`/post1/it/${post.slug}`}>
              <div className="p-6 bg-gray-700 hover:bg-gray-600 rounded-xl transition cursor-pointer border-2 border-yellow-500 hover:border-red-500">
                <h2 className="text-2xl font-semibold">{post.title}</h2>
                <p className="text-sm text-gray-300">자세히 보기</p>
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
