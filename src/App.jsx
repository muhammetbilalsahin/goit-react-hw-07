import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchContacts } from "./redux/contactsOps";
import { selectLoading } from "./redux/contactsSlice";
import ContactForm from "./components/ContactFrom/ContactFrom";
import ContactList from "./components/ContactList/ContactList";
import Filter from "./components/Filter/Filter";

export default function App() {
  const dispatch = useDispatch();
  const loading = useSelector(selectLoading); // <-- loading state çekildi

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div>
      <h1>Kişi Rehberi</h1>
      <ContactForm />
      <Filter />
      {loading && <p>Yükleniyor...</p>} {/* <-- Loading göstergesi */}
      <ContactList />
    </div>
  );
}
