// Декоративный объёмный фон — мягкие полупрозрачные формы вокруг
// основной рабочей области. Чисто визуальный элемент, без анимации,
// не мешает чтению интерфейса.
export function BackgroundScene() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bg-blob bg-blob--1" />
      <div className="bg-blob bg-blob--2" />
      <div className="bg-blob bg-blob--3" />
      <div className="bg-blob bg-blob--4" />
      <div
        className="bg-shadow-soft"
        style={{ width: 500, height: 200, top: '38%', left: '38%' }}
      />
    </div>
  );
}
