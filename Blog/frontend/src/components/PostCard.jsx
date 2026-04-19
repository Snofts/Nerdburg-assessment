function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function PostCard({ post }) {
  return (
    <article className="group rounded-[1.5rem] bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
      <div className="overflow-hidden rounded-[1.2rem] bg-slate-200">
        <img
          src={post.image}
          alt={post.title}
          className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span>{formatDate(post.date)}</span>
        <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 font-semibold text-sky-700">
          {post.category}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-bold leading-snug text-slate-900">
        {post.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {post.excerpt}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
          {post.author
            .split(" ")
            .map((name) => name[0])
            .join("")
            .slice(0, 2)}
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{post.author}</p>
          <p className="text-xs text-slate-500">{post.category} Writer</p>
        </div>
      </div>
    </article>
  );
}

export default PostCard;