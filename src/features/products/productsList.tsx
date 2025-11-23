import DeleteIcon from "@mui/icons-material/Delete";
 import StarIcon from "@mui/icons-material/Star";
import { useEffect } from "react";
import {
  fetchProducts,
  selectProducts,
  selectLoading,
  selectError,
  removeProduct,
} from "./productsSlice";

import styles from "./ProductsList.module.css";
import { useAppDispatch, useAppSelector } from "../../app/hooks";


export const ProductsList = () => {
  const dispatch = useAppDispatch();

  const products = useAppSelector(selectProducts);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p className={styles.loading}>Loading ...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

   return (
    <div className={styles.grid}>
      {products.map((product) => (
        <div key={product.id} className={styles.card}>

          <button
            className={styles.deleteButton}
            onClick={() => dispatch(removeProduct(product.id))}
          >
            <DeleteIcon fontSize="small" />
          </button>

          <img src={product.image} alt={product.title} className={styles.image} />

          <h2 className={styles.title}>{product.title}</h2>

          <div className={styles.rating}>
            {Array.from({ length: Math.round(product.rating.rate) }, (_, i) => (
              <StarIcon className={styles.star} key={i} fontSize="small" />
            ))}
            <span className={styles.ratingNumber}>
              {product.rating.rate} / {product.rating.number}
            </span>
          </div>

          <p className={styles.price}>
            <span>price:</span> {product.price}€
          </p>
        </div>
      ))}
    </div>
  );
};
