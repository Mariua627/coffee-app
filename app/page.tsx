export default function Home() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-4xl font-bold mb-4">Coffee House</h1>
      <p className="mb-6">Лучший кофе в городе</p>

      <a href="/menu" className="bg-white text-black px-6 py-3 rounded">
        Перейти в меню
      </a>
    </div>
  );
}