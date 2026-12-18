/**
 * MITTU SISTER MBA Career Tracker
 * Route: /mittu-sister
 *
 * The existing tracker is kept as a static HTML app under /public so its
 * Excel import, CSV export, filters and localStorage behaviour remain intact.
 */
export const metadata = {
  title: "MITTU SISTER | MBA Career Command Centre",
  description:
    "MBA job application tracker for growth, marketing, product marketing and strategy roles.",
};

export default function MittuSisterPage() {
  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        background: "#080d19",
      }}
    >
      <iframe
        title="MITTU SISTER MBA Career Tracker"
        src="/mittu-sister/index.html"
        style={{
          display: "block",
          width: "100%",
          height: "100vh",
          minHeight: "720px",
          border: 0,
          background: "#080d19",
        }}
        loading="eager"
      />
    </main>
  );
}
