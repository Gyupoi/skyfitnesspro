import Image from "next/image";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import ScrollToTop from "@/components/ScrollToTop";
import { getCourses } from "@/api/courses";
import styles from "./page.module.css";

const courseImages: Record<string, string> = {
  ab1c3f: "/images/yoga.png",
  "6i67sm": "/images/step-aerobics.png",
  kfpq8e: "/images/stretching.png",
  q02a6i: "/images/bodyflex.png",
  ypox9r: "/images/fitness.png",
};

export default async function Home() {
  const courses = await getCourses();
  const sortedCourses = [...courses].sort((a, b) => a.order - b.order);

  return (
    <main className={styles.home}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo} aria-label="SkyFitnessPro">
          <Image
            src="/images/logo.svg"
            alt="SkyFitnessPro"
            width={220}
            height={35}
            priority
          />
        </Link>

        <button className={styles["login-button"]} type="button">
          Войти
        </button>
      </header>

      <section className={styles.hero}>
        <p className={styles["hero__subtitle"]}>
          Онлайн-тренировки для занятий дома
        </p>

        <div className={styles["hero__heading"]}>
          <h1>
            Начните заниматься спортом
            <br />и улучшите качество жизни
          </h1>

          <div className={styles["hero__side-text"]}>
            <Image
              src="/images/hero-badge.png"
              alt="Измени своё тело за полгода!"
              width={288}
              height={121}
              priority
            />
          </div>
        </div>

        <div className={styles["courses-grid"]}>
          {sortedCourses.map((course) => (
            <CourseCard
              key={course._id}
              title={course.nameRU}
              image={courseImages[course._id]}
              durationInDays={course.durationInDays}
              dailyDuration={course.dailyDurationInMinutes}
              difficulty={course.difficulty}
            />
          ))}
        </div>
      </section>

      <ScrollToTop />
    </main>
  );
}
