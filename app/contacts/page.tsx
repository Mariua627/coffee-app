export default function Contacts() {
  return (
    <div className="p-10">
      <h1 className="text-3xl mb-4">Контакты</h1>
      <p>Адрес: г. Москва, ул. Кофейная, 10</p>
      <p>Телефон: +7 (999) 123-45-67</p>
      <p>Часы работы: 08:00 – 22:00</p>

      <div className="mt-6 h-64 bg-gray-200 rounded flex items-center justify-center text-black">
        <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1590.1902244835253!2d37.611862062817046!3d55.69127252839388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54ca8181725cf%3A0x4235fc389dbf8faf!2z0KjQutC-0LvQsCAyNtC60LDQtNGA!5e0!3m2!1sru!2sru!4v1776980097139!5m2!1sru!2sru"
  width="100%"
  height="300"
  style={{ border: 0 }}
  loading="lazy"
  allowFullScreen
></iframe>
      </div>
    </div>
  );
}