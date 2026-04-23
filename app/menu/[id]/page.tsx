export default function Item({ params }: { params: { id: string } }) {
  return (
    <div className="p-10">
      <h1 className="text-3xl mb-4">Блюдо #{params.id}</h1>
      <p className="mb-2">Описание блюда</p>
      <p className="mb-4">Цена: 200 ₽</p>
      <a href="/menu" className="text-blue-500">
        ← Назад в меню
      </a>
    </div>
  );
}