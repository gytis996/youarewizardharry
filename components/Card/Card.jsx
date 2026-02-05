import styles from "./styles.module.css";

const Card = ({ id, img, name, onClick }) => {
  const imageUrl = img && img !== "" ? img : "/no-img.png";

  return (
    <div className={styles.card} onClick={onClick}>
      <img src={imageUrl} alt={name} />
      <h3 className={styles.name}>{name}</h3>
    </div>
  );
};

export default Card;
