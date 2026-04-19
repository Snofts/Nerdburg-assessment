import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/NavBar";
import FeaturedPost from "./components/FeaturedPost";
import PostCard from "./components/PostCard";
import Pagination from "./components/Pagination";
import { useRef } from "react";

const API_BASE_URL = "http://localhost:5000";

function App() {
  const [posts, setPosts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 500);

    return () => clearTimeout(debounceRef.current);
  }, [searchInput]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });

        if (search) {
          params.append("search", search);
        }

        const response = await fetch(
          `${API_BASE_URL}/posts?${params.toString()}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts. Please try again.");
        }

        const data = await response.json();

        setPosts(data.posts);
        setTotal(data.total);
        setTotalPages(data.totalPages);
      } catch (err) {
        setError(err.message || "Something went wrong.");
        setPosts([]);
        setTotal(0);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [page, limit, search]);

  const featuredPost = posts[0] || null;
  const gridPosts = posts.slice(1);

  const statusText = useMemo(() => {
    if (loading) return "Loading posts...";
    if (error) return "There was a problem loading posts.";
    if (total === 0) return "No posts found.";
    return `${total} post${total === 1 ? "" : "s"} found`;
  }, [loading, error, total]);

  return (
    <div className="min-h-screen bg-[#eef5f8]">
      <div>
        <Navbar
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          setSearch={setSearch}
          setPage={setPage}
          debounceRef={debounceRef}
        />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/40 bg-slate-900 shadow-xl">
          <div className="relative isolate px-6 py-16 sm:px-10 sm:py-20">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(249,115,22,0.55),rgba(15,23,42,0.78),rgba(2,6,23,0.92))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_32%)]" />
            <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">
                Blog Insights
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Explore thoughtful articles and practical development insights
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                Browse paginated posts, search through content instantly, and
                view a clean blog experience powered by React and Express.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-4 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>{statusText}</p>
          <p>
            Page {page} of {totalPages}
          </p>
        </div>

        <main className="mt-8">
          {loading ? (
            <div className="rounded-[1.75rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-600">Loading posts...</p>
            </div>
          ) : error ? (
            <div className="rounded-[1.75rem] bg-white p-8 shadow-sm ring-1 ring-red-200">
              <p className="font-medium text-red-600">{error}</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="rounded-[1.75rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-600">No posts matched your search.</p>
            </div>
          ) : (
            <>
              {featuredPost && <FeaturedPost post={featuredPost} />}

              {gridPosts.length > 0 && (
                <section className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                  {gridPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </section>
              )}
            </>
          )}

          {!loading && !error && totalPages > 1 && (
            <div className="mt-12">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
