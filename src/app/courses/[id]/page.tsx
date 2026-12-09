import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse } from "@/api/courses";
import AuthModal from "@/components/auth/AuthModal";
import AddCourseButton from "@/components/courses/AddCourseButton";
import ScrollToTop from "@/components/layout/ScrollToTop";
import {
  courseColors,
  courseImages,
  defaultCourseColor,
} from "@/lib/courseMeta";
import styles from "./page.module.css";

function SparkleIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path
        d="M13 3c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z"
        fill="#000"
      />
    </svg>
  );
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getCourse(id);

  if (!course) {
    notFound();
  }

  const color = courseColors[id] ?? defaultCourseColor;
  const image = courseImages[id];

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <Link href="/" className={styles.logo} aria-label="SkyFitnessPro">
            <Image
              src="/images/logo.svg"
              alt="SkyFitnessPro"
              width={220}
              height={35}
              priority
            />
          </Link>
          <p className={styles.tagline}>Онлайн-тренировки для занятий дома</p>
        </div>

        <AuthModal />
      </header>

      <section className={styles.banner} style={{ background: color }}>
        <h1>{course.nameRU}</h1>

        {image && (
          <div className={styles.bannerImage}>
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 760px"
            />
          </div>
        )}
      </section>

      {course.fitting.length > 0 && (
        <section className={styles.section}>
          <h2>Подойдет для вас, если:</h2>

          <ul className={styles.fitting}>
            {course.fitting.map((text, index) => (
              <li key={text}>
                <span className={styles.number}>{index + 1}</span>
                <span className={styles.fittingText}>{text}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {course.directions.length > 0 && (
        <section className={styles.section}>
          <h2>Направления</h2>

          <ul className={styles.directions}>
            {course.directions.map((direction) => (
              <li key={direction}>
                <SparkleIcon />
                {direction}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2>
            Начните путь
            <br />к новому телу
          </h2>

          <ul>
            <li>проработка всех групп мышц</li>
            <li>тренировка суставов</li>
            <li>улучшение циркуляции крови</li>
            <li>упражнения заряжают бодростью</li>
            <li>помогают противостоять стрессам</li>
          </ul>

          <AddCourseButton courseId={course._id} />
        </div>
      </section>

      <ScrollToTop />
    </main>
  );
}
