"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Trash2 } from "lucide-react";

type Post = {
  _id: string;
  authorName: string;
  title: string;
  content: string;
  createdAt: string;
};

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function loadPosts() {
    const res = await fetch("http://127.0.0.1:5050/api/community");
    const data = await res.json();
    setPosts(data);
  }

  async function createPost(e: React.FormEvent) {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token) {
      alert("Please login first.");
      return;
    }

    const res = await fetch("http://127.0.0.1:5050/api/community", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        content,
        authorName: user.name || "Anonymous",
      }),
    });

    if (!res.ok) {
      alert("Failed to create post.");
      return;
    }

    setTitle("");
    setContent("");
    loadPosts();
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this post?")) return;

    const token = localStorage.getItem("token");

    const res = await fetch(`http://127.0.0.1:5050/api/community/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setPosts(posts.filter((post) => post._id !== id));
      alert("Post deleted successfully.");
    } else {
      alert("You can only delete your own posts.");
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black">Community</h1>
        <p className="mt-4 text-slate-400">
          Share ideas, questions, and simulation insights.
        </p>

        <Card className="mt-10 border-blue-500/20 bg-black/40">
          <h2 className="text-2xl font-bold">Create Discussion Post</h2>

          <form onSubmit={createPost} className="mt-6 grid gap-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title"
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
            />

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your idea..."
              className="min-h-32 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
            />

            <button className="rounded-xl bg-blue-600 px-5 py-3 font-bold hover:bg-blue-700">
              Publish Post
            </button>
          </form>
        </Card>

        <div className="mt-10 grid gap-5">
          {posts.map((post) => (
            <Card key={post._id} className="border-blue-500/20 bg-black/40">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">{post.title}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Posted by {post.authorName} •{" "}
                    {new Date(post.createdAt).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => deletePost(post._id)}
                  className="rounded-xl bg-red-600 p-3 hover:bg-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <p className="mt-4 text-slate-300">{post.content}</p>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
