import { useDispatch, useSelector } from "react-redux";
import { changeFilter, selectNameFilter } from "../../redux/filterSlice";
import styles from "./Filter.module.css";

export default function Filter() {
  const dispatch = useDispatch();
  const filterValue = useSelector(selectNameFilter);

  const handleChange = (e) => {
    dispatch(changeFilter(e.target.value));
  };

  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>
        Kişi ara:
        <input
          type="text"
          value={filterValue}
          onChange={handleChange}
          className={styles.input}
        />
      </label>
    </div>
  );
}
