import { posts } from '../../../data/posts.js';

export default function BlogDetail({ params }) {
  const { slug } = params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="text-center text-red-500 mt-10">
        Artikel tidak ditemukan!
      </div>
    );
  }

  return (
    <article className="max-w-2xl mx-auto mt-8">
      <h1 className="text-4xl font-bold mb-2">
        {post.title}
      </h1>

      <div className="text-sm text-gray-500 mb-4">
        Ditulis oleh <span className="font-medium">{post.Author}</span> •{" "}
        <span>{post.Date}</span>
      </div>

      <div className="text-gray-400 mb-8">
        ID Artikel: {post.id} | Slug: {slug}
      </div>

      <div className="prose lg:prose-xl">
        <p>{post.content}</p>
      </div>

      <br />

      <a href="/blog" className="text-blue-600 hover:underline">
        &larr; Kembali ke Daftar
      </a>
    </article>
  );
}