"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Separator from "@/components/ui/separator";

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export function CommentSection() {
  const [author, setAuthor] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchComments = async () => {
    try {
      const res = await fetch("http://localhost:3001/lesson/comments");
      if (res.ok) {
        const data = await res.json();
        setComments(data);
      }
    } catch (error) {
      console.error("Erro ao carregar comentários:", error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/lesson/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, email, content }),
      });

      if (res.ok) {
        setAuthor("");
        setEmail("");
        setContent("");
        await fetchComments();
      }
    } catch (error) {
      console.error("Erro ao enviar comentário:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="text-lg font-semibold">Deixe sua dúvida</h3>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            placeholder="Seu nome"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <Textarea
          placeholder="Escreva sua dúvida ou comentário..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Enviar Comentário"}
        </Button>
      </form>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Comentários ({comments.length})
        </h3>

        {comments.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhum comentário ainda. Seja o primeiro a perguntar!
          </p>
        ) : (
          <div className="space-y-3">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">
                    {comment.author}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(comment.createdAt).toLocaleDateString("pt-BR")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {comment.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}