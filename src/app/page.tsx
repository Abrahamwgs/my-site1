import { SplineSceneBasic } from "@/components/demo/spline-scene-basic";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="space-y-2 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-sky-400">
            Abraham Worku
          </p>
          <h1 className="text-3xl font-semibold text-neutral-100 md:text-4xl">
            Full-stack developer · AI-powered apps
          </h1>
          <p className="mx-auto max-w-2xl text-neutral-400">
            Interactive 3D showcase integrated with shadcn/ui, Tailwind CSS, and
            Spline.
          </p>
        </header>

        <SplineSceneBasic />
      </div>
    </main>
  );
}
