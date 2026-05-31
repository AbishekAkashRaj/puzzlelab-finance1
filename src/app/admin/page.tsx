"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Users, BarChart3, MessageSquare, Shield, Trash2, Radio } from "lucide-react";
import { io } from "socket.io-client";

type Stats = {
  users: number;
  posts: number;
  simulations: number;
};

type UserItem = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

type PostItem = {
  _id: string;
  title: string;
  content: string;
  authorName: string;
  createdAt: string;
};

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [posts, setPosts] = useState<PostItem[]>([]);

  function getToken() {
    return localStorage.getItem("token");
  }

  async function loadAdminData() {
    const token = getToken();

    if (!token) {
      window.location.href = "/login";
      return;
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const statsRes = await fetch("http://127.0.0.1:5050/api/admin/stats", { headers });

    if (!statsRes.ok) {
      alert("Admin access only");
      window.location.href = "/dashboard";
      return;
    }

    const usersRes = await fetch("http://127.0.0.1:5050/api/admin/users", { headers });
    const postsRes = await fetch("http://127.0.0.1:5050/api/admin/posts", { headers });

    setStats(await statsRes.json());
    setUsers(await usersRes.json());
    setPosts(await postsRes.json());
  }

  async function deleteUser(id: string) {
    if (!confirm("Delete this user and all related data?")) return;

    const token = getToken();

    const res = await fetch(`http://127.0.0.1:5050/api/admin/users/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setUsers(users.filter((user) => user._id !== id));
      loadAdminData();
      alert("User deleted successfully.");
    } else {
      alert("Failed to delete user.");
    }
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this community post?")) return;

    const token = getToken();

    const res = await fetch(`http://127.0.0.1:5050/api/admin/posts/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setPosts(posts.filter((post) => post._id !== id));
      loadAdminData();
      alert("Post deleted successfully.");
    } else {
      alert("Failed to delete post.");
    }
  }

  useEffect(() => {
    loadAdminData();

    const socket = io("http://127.0.0.1:5050");

    socket.on("activity:new", (newLog) => {
      setActivity((prev) => [newLog, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="flex items-center gap-3 text-4xl font-black">
          <Shield className="text-blue-400" />
          Admin Dashboard
        </h1>

        <p className="mt-4 text-slate-400">
          Manage users, simulations, and community moderation.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card className="border-blue-500/20 bg-black/40">
            <Users className="text-blue-400" />
            <p className="mt-5 text-sm text-slate-400">Total Users</p>
            <p className="mt-2 text-4xl font-black">{stats?.users ?? "..."}</p>
          </Card>

          <Card className="border-emerald-500/20 bg-black/40">
            <BarChart3 className="text-emerald-400" />
            <p className="mt-5 text-sm text-slate-400">Total Simulations</p>
            <p className="mt-2 text-4xl font-black">{stats?.simulations ?? "..."}</p>
          </Card>

          <Card className="border-purple-500/20 bg-black/40">
            <MessageSquare className="text-purple-400" />
            <p className="mt-5 text-sm text-slate-400">Community Posts</p>
            <p className="mt-2 text-4xl font-black">{stats?.posts ?? "..."}</p>
          </Card>
        </div>

        <section className="mt-12">
          <h2 className="text-3xl font-black">User Management</h2>

          <div className="mt-6 grid gap-4">
            {users.map((user) => (
              <Card key={user._id} className="border-blue-500/20 bg-black/40">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold">{user.name}</h3>
                    <p className="text-slate-400">{user.email}</p>
                    <p className="mt-1 text-sm text-blue-400">Role: {user.role}</p>
                  </div>

                  <button
                    onClick={() => deleteUser(user._id)}
                    className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold hover:bg-red-700"
                  >
                    <Trash2 size={18} />
                    Delete User
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-black">Post Moderation</h2>

          <div className="mt-6 grid gap-4">
            {posts.map((post) => (
              <Card key={post._id} className="border-purple-500/20 bg-black/40">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold">{post.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Posted by {post.authorName} • {new Date(post.createdAt).toLocaleString()}
                    </p>
                    <p className="mt-3 text-slate-300">{post.content}</p>
                  </div>

                  <button
                    onClick={() => deletePost(post._id)}
                    className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold hover:bg-red-700"
                  >
                    <Trash2 size={18} />
                    Delete Post
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
