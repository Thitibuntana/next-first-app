export default function page({ params }: { params: { teacherId: string } }) {
  const { teacherId } = params;

  return (
    <div>
      <h1 className="text-2xl font-bold text-center">
        Hello, Teacher: {teacherId}
      </h1>
      <hr />
      <p className="text-center">
        Welcome to the student page for code: {teacherId}. Here you can find all
        relevant information and resources.
      </p>
    </div>
  );
}
