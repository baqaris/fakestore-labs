"use client";

import { type NewProduct, fetchCreateProduct } from "@/src/lib/products";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

import styles from "./page.module.css";


export default function addProductPage() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState<string>("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const ctrlRef = useRef<AbortController | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null)

    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;

    const p = Number(price);

    if (!title.trim()) setError("Title is Required");
    if (!Number.isFinite(p) || p <= 0) setError("Price must be Possitive number!");
    if (!image.trim()) setError("Image URL is required");
    if(!category.trim()) setError("Category is required!")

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
      // ხო შეიძ₾ება setTImeout დასვათ რომ არ გადავიდეს სანამ ერორს არ წაიკითხვავს მგონი ახლა პირდაპირ routeზე უსვებს!
      if (created?.id) {
        router.push(`/products/${created.id}`);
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

return(
  <main className={styles.main}>

    <h1> Creating product</h1>
    <div className={styles.errorContainer}>
      {error && <p>requirement: {error}</p>}
    </div>

    <form onSubmit={onSubmit} className={styles.formContainer}>
      <input value={title} onChange={(e)=> setTitle(e.target.value)} placeholder="Title..."/>
      <input value={price} onChange={(e)=> setPrice(e.target.value)} placeholder="Price...."/>
      <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Https://...."/>
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="category..."/>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Discribe your product..."/>
      <button type="submit" className={styles.btn}>
        {loading ? "Adding..." :"Add product"}
      </button>
    </form>
  </main>
)


}