function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function FeaturedPost({ post }) {
  return (
    <section className="grid gap-8 rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:p-8">
      <div className="overflow-hidden rounded-[1.5rem] bg-slate-200">
        <img
          src={post.image}
          alt={post.title}
          className="aspect-[16/11] w-full object-cover transition duration-300 hover:scale-[1.02]"
        />
      </div>

      <div>
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>{formatDate(post.date)}</span>
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
            {post.category}
          </span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h2>

        <p className="mt-4 text-base leading-8 text-slate-600">
          {post.excerpt}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
            {post.author
              .split(" ")
              .map((name) => name[0])
              .join("")
              .slice(0, 2)}
          </div>

          <div>
            <p className="font-semibold text-slate-900">{post.author}</p>
            <p className="text-sm text-slate-500">{post.category} Writer</p>
          </div>
        </div>

        <div className="mt-8 space-y-5">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Introduction
            </h3>
            <p className="mt-2 leading-7 text-slate-600">
              {post.content.introduction}
            </p>
          </div>

          {post.content.sections?.[0] && (
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {post.content.sections[0].heading}
              </h3>
              <p className="mt-2 leading-7 text-slate-600">
                {post.content.sections[0].body}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FeaturedPost;