export default function Heading({ title, subtitle }) {
  return (
    <div className="mb-10 text-center">
      <h1 className="text-4xl font-extrabold text-gray-900">{title}</h1>
      {subtitle && <p className="text-gray-500 mt-2">{subtitle}</p>}
      <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded"></div>
    </div>
  );
}