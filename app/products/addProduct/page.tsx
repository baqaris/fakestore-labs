// app\products\addProduct\page.tsx

"use client";

import { type NewProduct, fetchCreateProduct } from "@/src/lib/products";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

import styles from "./page.module.css";


type FieldError = Partial<{
  title: string;
  image: string;
  price: string;
  category: string;
  description: string;
}>




export default function addProductPage() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState<string>("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [errorInput, setErrorInput] = useState<FieldError>({});

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const ctrlRef = useRef<AbortController | null>(null);



  function validate(): FieldError {
    const err: FieldError = {};
    const p = Number(price);

    if (!title.trim()) err.title = "Title is Required";
    if (!image.trim()) err.image = "Image is Required";
    if (!Number.isFinite(p)) {
      err.price = "Price must be Number"
    } else if (p <= 0) {
      err.price = "Price must be Possition Numebr!"
    }
    if (!category.trim()) err.category = "Choose category";
    if (!description.trim()) err.description = "Description is required!";

    return err;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorInput({});
    setError(null)

    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrorInput(err);
      return;
    }

    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;

    const p = Number(price);



    const body: NewProduct = {
      title: title.trim(),
      image: image.trim(),
      price: p,
      description: description.trim() || undefined,
      category: category.trim() || undefined,
    }



    try {
      setLoading(true);
      const created = await fetchCreateProduct(body, ctrl.signal);

      if (created) {
        router.push(`/products`); //  რეალურ შემთხევაში დამატებულ id-ზე როუტი router.push(`/products/${created.id}`);
      } else {
        router.push("/products");
      }
    } catch (e) {
      setError("creating product failed")
    } finally {
      setLoading(false);
      if (ctrlRef.current === ctrl) ctrlRef.current = null;
    }

  }

  return (
    <main className={styles.main}>

      <h1> Creating product</h1>
      <div className={styles.errorContainer}>
        {error && <p>requirement: {error}</p>}
      </div>

      <form onSubmit={onSubmit} className={styles.formContainer}>

        <label htmlFor="title">Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title..." id="title" />
          {errorInput.title && <p className={styles.inpoutErrors}> {errorInput.title}</p>}
        </label>

        <label htmlFor="price">Price
          <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price...." id="price" />
          {errorInput.price && <p className={styles.inpoutErrors} >{errorInput.price}</p>}
        </label>

        <label htmlFor="image"> Image URL
          <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Https://...." id="image" />
          {errorInput.image && <p className={styles.inpoutErrors}>{errorInput.image}</p>}
        </label>

        <label htmlFor="category">Category
          <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="category..." id="category" />
          {errorInput.category && <p className={styles.inpoutErrors}>{errorInput.category}</p>}
        </label>

        <label htmlFor="description">
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Discribe your product..." id="description" />
          {errorInput.description && <p className={styles.inpoutErrors}>{errorInput.description}</p>}
        </label>


        <button type="submit" className={styles.btn}>
          {loading ? "Adding..." : "Add product"}
        </button>
      </form>
    </main>
  )


}