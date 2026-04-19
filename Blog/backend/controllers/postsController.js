import posts from "../data/posts.js";

export function getPosts(req, res, next) {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const requestedLimit = Number.parseInt(req.query.limit, 10) || 5;
    const limit = Math.min(Math.max(requestedLimit, 1), 10);
    const search = (req.query.search || "").trim().toLowerCase();

    const filteredPosts = posts.filter((post) => {
      if (!search) return true;

      const searchableText = [
        post.title,
        post.excerpt,
        post.category,
        post.author,
        post.date,
        post.content.introduction,
        post.content.conclusion,
        ...post.content.sections.map((section) => section.heading),
        ...post.content.sections.map((section) => section.body),
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(search);
    });

    const total = filteredPosts.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const safePage = Math.min(page, totalPages);
    const startIndex = (safePage - 1) * limit;
    const paginatedPosts = filteredPosts.slice(startIndex, startIndex + limit);

    res.status(200).json({
      success: true,
      total,
      page: safePage,
      limit,
      totalPages,
      posts: paginatedPosts,
    });
  } catch (error) {
    next(error);
  }
}
