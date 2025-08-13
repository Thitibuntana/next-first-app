export default function page({ params }: { params: { stuCode: string } }) {
  const { stuCode } = params;

  return (
    <div>
      <h1 className="text-2xl font-bold text-center">
        Hello, Student: {stuCode}
      </h1>
      <hr />
      <p className="text-center">
        Welcome to the student page for code: {stuCode}. Here you can find all
        relevant information and resources.
      </p>
    </div>
  );
}
