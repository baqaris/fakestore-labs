"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, useParams, notFound } from "next/navigation";
import type { RawProduct, NewProduct } from "@/src/lib/products";
import { fetchProductById, fetchEditProduct } from "@/src/lib/products";
import axios from "axios";
import styles from "./page.module.css";


export default function EditPage() {
    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [initLoading, setInintLoading] = useState(true);

    const router = useRouter();
    const ctrlRef = useRef<AbortController | null>(null);

    const params = useParams<{ id: string | string[] }>();
    const idStr = Array.isArray(params.id) ? params.id[0] : params.id;
    const productId = Number(idStr);

    if (!Number.isFinite(productId) || productId <= 0) {
        return notFound();
    }

    const load = useCallback(async () => {
        ctrlRef.current?.abort();
        const ctrl = new AbortController();
        ctrlRef.current = ctrl;
        try {
            setInintLoading(true);
            setError(null);
            const data: RawProduct = await fetchProductById(productId, ctrl.signal);
            setTitle(data.title ?? "");
            setImage(data.image ?? "");
            setPrice(String(data.price ?? ""));
            setDescription(data.description ?? "");
            setCategory(data.category ?? "");

        } catch (e: unknown) {
            if (axios.isCancel(e)) return;
            if (axios.isAxiosError(e)) {
                setError(e?.message ?? "Editing failed");
            } else {
                setError("Unexpectable Error")
            }
        } finally {
            setInintLoading(false);
            if (ctrlRef.current === ctrl) ctrlRef.current = null;
        }
    }, [productId]);

    useEffect(() => {
        load();
        return () => ctrlRef.current?.abort();
    }, [load])


    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);

        const p = Number(price);

        if (!title.trim()) setError("title is Required");
        if (!Number.isFinite(p) || p <= 0) setError("Price must be Possitive number");
        if (!image.trim()) setError("Image URL is required!");

        const body: NewProduct = {
            title: title.trim(),
            price: p,
            image: image.trim(),
            description: description.trim() || undefined,
            category: category.trim() || undefined,

        }


        ctrlRef.current?.abort();
        const ctrl = new AbortController();
        ctrlRef.current = ctrl;
        try {
            setLoading(true);
            await fetchEditProduct(productId, body, ctrl.signal);
            router.push(`/products/${productId}`)
        } catch (e: unknown) {
            if (axios.isCancel(e)) return;
            if (axios.isAxiosError(e)) {
                setError(e?.message ?? "Editing failed!");
            } else {
                setError("Error!")
            }
        } finally {
            setLoading(false);
            if (ctrlRef.current === ctrl) ctrlRef.current = null;
        }
    }

    if (initLoading) return (
        <div className={styles.errorContainer}>
            <p className={styles.loading}>Loading...</p>
        </div>
    )

    return (
        <main className={styles.main}>

            <h1>Edit Product</h1>
            <form className={styles.form} onSubmit={onSubmit}>
                <div className={styles.inputError}>
                    <label className={styles.title} htmlFor="title"> Title   </label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Edit Title..." id="title" />
                    {error && !title.trim() && <p>title is Required</p>}

                </div>

                <div className={styles.inputError}>
                    <label className={styles.title} htmlFor="price"> Price   </label>
                    <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Edit Price..." id="price" />
                    {error && !price.trim() && <p>Price must Be Possitive number</p>}
                </div>

                <div className={styles.inputError}>
                    <label className={styles.title} htmlFor="image"> Image URL  </label>
                    <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Edit image URL..." id="image" />
                    {error && !image.trim() && <p>Please Enter correct image URL!</p>}
                </div>

                <div className={styles.inputError}>
                    <label className={styles.title} htmlFor="category"> Category  </label>
                    <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Edit Category..." id="category" />
                    {error && !category.trim() && <p>Please Enter category!</p>}
                </div>

                <div className={styles.inputError}>
                    <label className={styles.title} htmlFor="description"> Description  </label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Edit description..." id="description" />
                    {error && !description.trim() && <p>Please Enter Description!</p>}
                </div>
                <div className={styles.buttons}>
                    <button type="submit">
                        {loading ? "Saving..." : "Save product"}
                    </button>
                    <button type="button" onClick={() => router.push("/products")}>Cancel</button>

                </div>   
                </form>
        </main>
    )



}