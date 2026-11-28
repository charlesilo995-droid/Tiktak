export default function RegisterPage() {
  async function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventEvent;
  }
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl" action="/api/register" method="post">
        <h1 className="text-3xl font-black">Create your account</h1>
        <div className="mt-6 space-y-4">
          <input className="w-full rounded-xl border p-3" name="name" placeholder="Full name" required />
          <input className="w-full rounded-xl border p-3" name="username" placeholder="Username" required />
          <input className="w-full rounded-xl border p-3" name="email" type="email" placeholder="Email" required />
          <input className="w-full rounded-xl border p-3" name="password" type="password" minLength={8} placeholder="Password (8+ characters)" required />
          <button className="w-full rounded-xl bg-indigo-600 py-3 font-bold text-white" type="submit">Create account</button>
        </div>
      </form>
    </main>
  );
}
