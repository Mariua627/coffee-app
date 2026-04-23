const menu = [
  { id: 1, name: "Капучино", price: 200 },
  { id: 2, name: "Латте", price: 250 },
];

export default function Menu() {
  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Меню</h1>

      <div className="grid grid-cols-2 gap-6">
        {menu.map((item) => (
          <a
            key={item.id}
            href={`/menu/${item.id}`}
            className="border p-4 rounded"
          >
            <h2>{item.name}</h2>
            <p>{item.price} ₽</p>
          </a>
        ))}
      </div>
    </div>
  );
}