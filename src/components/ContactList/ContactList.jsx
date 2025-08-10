import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../../redux/contactsOps";
import { selectFilteredContacts } from "../../redux/contactsSlice";
import styles from "./ContactList.module.css";

export default function ContactList() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectFilteredContacts);

  if (contacts.length === 0) {
    return <p className={styles.empty}>Kayıtlı kişi yok</p>;
  }

  return (
    <ul className={styles.list}>
      {contacts.map(({ id, name, number }) => (
        <li key={id} className={styles.item}>
          <span className={styles.text}>
            {name}: {number} 
          </span>
          <button
            onClick={() => dispatch(deleteContact(id))}
            className={styles.button}
          >
            Sil
          </button>
        </li>
      ))}
    </ul>
  );
}
