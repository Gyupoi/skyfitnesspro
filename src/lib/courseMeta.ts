// Оформление курсов из макета: картинка и цвет баннера по id курса
export const courseImages: Record<string, string> = {
  ab1c3f: "/images/yoga.png",
  "6i67sm": "/images/step-aerobics.png",
  kfpq8e: "/images/stretching.png",
  q02a6i: "/images/bodyflex.png",
  ypox9r: "/images/fitness.png",
};

export const courseColors: Record<string, string> = {
  ab1c3f: "#ffc700", // Йога
  kfpq8e: "#2491d2", // Стретчинг
  ypox9r: "#f7a012", // Фитнес
  "6i67sm": "#ff7e65", // Степ-аэробика
  q02a6i: "#7d458c", // Бодифлекс
};

export const defaultCourseColor = "#bceb30";
