import Image from "next/image";
import Link from "next/link";
import styles from "./CourseCard.module.css";
import CourseCardAdd from "./CourseCardAdd";
import calendarIcon from "../../../public/icons/IconCalendar.svg";
import clockIkon from "../../../public/icons/IconClock.svg";

type CourseCardProps = {
  id: string;
  title: string;
  image: string;
  durationInDays: number;
  dailyDuration: {
    from: number;
    to: number;
  };
  difficulty: string;
};

function DifficultyIcon({ difficulty }: { difficulty: string }) {
  // API отдаёт сложность по-русски ("сложный"); английские значения оставлены на всякий случай
  const level = difficulty.toLowerCase();
  const activeBars =
    level.startsWith("нач") || level === "beginner"
      ? 1
      : level.startsWith("сред") || level === "medium"
        ? 2
        : 3;

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="12" width="2.25" height="4.5" rx="0.5" fill="#D9D9D9" />
      <rect x="4.75" y="9" width="2.25" height="7.5" rx="0.5" fill="#D9D9D9" />
      <rect x="8.5" y="6" width="2.25" height="10.5" rx="0.5" fill="#D9D9D9" />
      <rect
        x="12.25"
        y="3"
        width="2.25"
        height="13.5"
        rx="0.5"
        fill="#D9D9D9"
      />

      {Array.from({ length: activeBars }).map((_, index) => (
        <rect
          key={index}
          x={1 + index * 3.75}
          y={12 - index * 3}
          width="2.25"
          height={4.5 + index * 3}
          rx="0.5"
          fill="#00C1FF"
        />
      ))}
    </svg>
  );
}

export default function CourseCard({
  id,
  title,
  image,
  durationInDays,
  dailyDuration,
  difficulty,
}: CourseCardProps) {
  return (
    <article className={styles["course-card"]}>
      <div className={styles["course-card__image"]}>
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 1200px) 50vw, 360px"
        />

        <Link
          className={styles["course-card__link"]}
          href={`/courses/${id}`}
          aria-label={`Открыть курс ${title}`}
        />

        <CourseCardAdd courseId={id} title={title} />
      </div>

      <div className={styles["course-card__content"]}>
        <h2>
          <Link href={`/courses/${id}`}>{title}</Link>
        </h2>

        <div className={styles["course-card__details"]}>
          <span>
            <Image src={calendarIcon} alt="" width={18} height={18} />
            {durationInDays} дней
          </span>

          <span>
            <Image src={clockIkon} alt="" width={18} height={18} />
            {dailyDuration.from}–{dailyDuration.to} мин/день
          </span>

          <span>
            <DifficultyIcon difficulty={difficulty} />
            Сложность
          </span>
        </div>
      </div>
    </article>
  );
}
