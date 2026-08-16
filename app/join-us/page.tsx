import Header from "../header";

export default function JoinUsPage() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-white">
      <Header />
      <iframe
        src="https://app.klubio.eu/judoakadeemia/apply?embed=1&primary=%233b82f6"
        title="Membership Application"
        className="min-h-0 w-full flex-1 border-0"
      />
    </div>
  );
}
