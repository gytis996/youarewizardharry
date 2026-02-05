import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header/Header";
import Main from "../components/Main/Main";

const Page = () => {
  const [characters, setCharacters] = useState();
  const fetchData = async () => {
    const response = await axios.get(
      "https://hp-api.onrender.com/api/characters",
    );
    setCharacters(response.data);
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Header />
      <Main data={characters} setData={setCharacters} />
    </>
  );
};
export default Page;
