export default function SectionTitle({
  children,
  as: Heading = "h1",
}: {
  children: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Heading className="mb-8 text-4xl font-heading sm:text-5xl opacity-80">
      <span className="">{children}</span>
    </Heading>
  );
}
