import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Separator from "@/components/ui/separator";
import { CommentSection } from "@/components/CommentSection";

interface Lesson {
  title: string;
  description: string;
  videoUrl: string;
  topics: string[];
}

async function getLesson(): Promise<Lesson> {
  const res = await fetch("http://localhost:3001/lesson", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Falha ao carregar a aula");
  }

  return res.json();
}

export default async function Home() {
  const lesson = await getLesson();

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <Card>
          <CardContent className="p-8">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                AULA 01
              </p>

              <h1 className="mt-2 text-4xl font-bold tracking-tight">
                {lesson.title}
              </h1>

              <p className="mt-3 max-w-2xl text-muted-foreground">
                {lesson.description}
              </p>
            </div>

            <div className="mt-8 aspect-video overflow-hidden rounded-lg bg-black">
              <iframe
                className="h-full w-full"
                src={lesson.videoUrl}
                title={lesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <Separator className="my-8" />

            <div>
              <h2 className="text-xl font-semibold">Sobre esta aula</h2>
              <p className="mt-3 text-muted-foreground">
                {lesson.description}
              </p>
            </div>

            <Separator className="my-8" />

            <div>
              <h2 className="text-xl font-semibold">O que você vai aprender</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {lesson.topics.map((topic) => (
                  <Badge key={topic}>{topic}</Badge>
                ))}
              </div>
            </div>

            <Separator className="my-8" />

            <CommentSection />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}