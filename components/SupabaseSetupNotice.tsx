"use client";

export default function SupabaseSetupNotice() {
  return (
    <div className="mx-auto mt-8 max-w-2xl px-4">
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
          Supabase Configuration Required
        </h2>
        <p className="text-yellow-700 dark:text-yellow-300 mb-4">
          To use this todo app with Supabase, you need to configure your environment variables.
        </p>
        <div className="space-y-2 text-sm text-yellow-700 dark:text-yellow-300">
          <p>1. Create a <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded">.env.local</code> file in your project root</p>
          <p>2. Add the following variables:</p>
          <pre className="bg-yellow-100 dark:bg-yellow-800 p-3 rounded mt-2 overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here`}
          </pre>
          <p>3. Get these values from your Supabase project dashboard</p>
          <p>4. Restart the development server</p>
        </div>
      </div>
    </div>
  );
}
