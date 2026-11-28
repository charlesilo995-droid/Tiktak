import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-2xl font-black tracking-tight text-indigo-600">Tiktak</Link>
          <div className="flex gap-3">
            <Link href="/login" className="rounded-full px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100">Log in</Link>
            <Link href="/register" className="rounded-full bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700">Join Tiktak</Link>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-700">Share your world</p>
          <h1 className="max-w-xl text-5xl font-black leading-tight text-slate-950 md:text-7xl">Find your people.<br />Share your story.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">Create posts, meet new people, follow conversations, and build a community that feels like you.</p>
          <Link href="/register" className="mt-8 inline-block rounded-full bg-indigo-600 px-7 py-4 font-bold text-white shadow-lg shadow-indigo-200 hover:-translate-y-0.5 hover:bg-indigo-700">Create free account</Link>
        </div>
        <div className="rounded-[2rem] bg-gradient-to-br from-indigo-500 to-violet-700 p-8 text-white shadow-2xl">
          <div className="rounded-3xl bg-white p-5 text-slate-900">
            <div className="flex items-center gap-3"><div class="h-12 w-12 rounded-full bg-gradient-to-br from-pink-400 to-orange-400"></div><div><b>Alex Morgan</b><p className="text-sm text-slate-500">@alex · 2m</p></div></div>
            <p className="mt-5 text-lg font-medium">Today was a good day to start something new ✨</p>
            <div className="mt-4 h-44 rounded-2xl bg-gradient-to-br from-cyan-300 via-indigo-300 to-fuchsia-300"></div>
            <div className="mt-4 flex gap-6 text-sm font-bold text-slate-500"><span>♥ 248</span><span>◆ 32 comments</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
