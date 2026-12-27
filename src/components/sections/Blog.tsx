"use client";

import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

// Helper to strip HTML tags from string to create excerpt
function extractExcerpt(html: string) {
  if (typeof window === "undefined") return ""; // SSR safety
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  const text = tmp.textContent || tmp.innerText || "";
  return text.substring(0, 120) + "...";
}

// Function to estimate reading time based on word count
function estimateReadTime(html: string) {
  if (typeof window === "undefined") return "5 min read";
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  const text = tmp.textContent || tmp.innerText || "";
  const wordCount = text.split(/\s+/).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200)); // 200 words per minute
  return `${readTime} min read`;
}

// Format date "2023-11-20 09:30:00" to "November 20, 2023"
function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  gradient: string;
  link: string;
}

export function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Public Medium profile.
  const mediumUsername = "@bassemelsayd072";

  useEffect(() => {
    async function fetchMediumPosts() {
      try {
        // We add a timestamp to bypass rss2json's strict 1-hour cache
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/${mediumUsername}`);
        const data = await response.json();

        if (data.status === "ok" && data.items && data.items.length > 0) {
          const gradients = ["from-blue-500/20", "from-primary/20", "from-accent/20"];

          const formattedPosts = data.items.slice(0, 3).map((item: { title: string; description: string; content: string; pubDate: string; categories?: string[]; link: string }, index: number) => ({
            title: item.title,
            excerpt: extractExcerpt(item.description || item.content),
            date: formatDate(item.pubDate),
            readTime: estimateReadTime(item.description || item.content),
            category: item.categories && item.categories.length > 0 ? item.categories[0].toUpperCase() : "ARTICLE",
            gradient: `${gradients[index % gradients.length]} to-transparent`,
            link: item.link
          }));

          setPosts(formattedPosts);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch Medium posts:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchMediumPosts();
  }, []);

  return (
    <section className="py-24 bg-[#020202] relative z-10" id="blog">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 mb-6"
          >
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-zinc-400">Knowledge Sharing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
          >
            Latest Articles
          </motion.h2>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
            <p>Fetching latest articles from Medium...</p>
          </div>
        ) : error || posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-400 border border-white/5 rounded-3xl bg-white/[0.02]">
            <BookOpen className="w-8 h-8 mb-4 opacity-50" />
            <p className="text-lg">Article feed temporarily unavailable.</p>
            <p className="text-sm mt-2">Visit my Medium profile using the link below.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative h-full flex"
              >
                <a href={post.link} target="_blank" rel="noopener noreferrer" className="flex flex-col w-full bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden hover:bg-white/[0.04] hover:border-white/20 transition-all duration-500 relative z-10">
                  {/* Subtle top gradient */}
                  <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${post.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="p-8 md:p-10 flex flex-col h-full relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full border border-white/10 bg-black/40 text-zinc-300">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 font-[family-name:var(--font-space-grotesk)] group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-zinc-400 leading-relaxed mb-8 flex-grow line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs font-medium text-zinc-500 mt-auto pt-6 border-t border-white/10">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Read More overlay indicator */}
                    <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-primary text-black flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.4)]">
                      <ArrowRight className="w-5 h-5 -rotate-45" />
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <a href={`https://medium.com/${mediumUsername}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-zinc-400 hover:text-primary transition-colors font-medium">
            Read more on Medium <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
