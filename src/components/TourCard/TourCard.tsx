import MenuKebabVerticalIcon from "@/assets/icons/menu-kebab-vertical";
import styles from "./tourCard.module.css";
import Button from "../ui/button";

export interface TourCardProps {
  trackId: string;
  title: string;
}

export default function TourCard({ trackId, title }: TourCardProps) {
  return (
    <article className={styles.root}>
      <div className={styles.header}>
        <p className={styles.subheader}>
          شناسه: <strong>{trackId}</strong>
        </p>
        <button>
          <MenuKebabVerticalIcon />
        </button>
      </div>
      <span className={styles.divider}></span>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.content}>
          <div className={styles.actions}>
            <Button variant="secondary">منتشر کردن</Button>
            <Button>ویرایش</Button>
          </div>
          <div className={styles.thumbnail}>
            <img src={`/tours/sample-thumbnail.jpg`} alt={title} />
          </div>
        </div>
      </div>
    </article>
  );
}
