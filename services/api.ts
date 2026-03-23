import axios from "axios";

const BASE_URL = "https://fakestoreapi.com/products";

export const fetchProducts = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const fetchProduct = async (id: string) => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};