const NotFound = () => (
  <main className="grid min-h-screen place-items-center bg-background px-6 text-center text-gray-900 dark:bg-darkthemebg dark:text-white">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">404</p>
      <h1 className="mt-3 text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-sm text-gray-500 dark:text-gray-300">
        The page you requested does not exist.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white"
      >
        Return home
      </a>
    </div>
  </main>
);
export default NotFound;
