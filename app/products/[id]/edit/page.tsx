// app\products\[id]\edit\page.tsx

"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import type { RawProduct, NewProduct } from "@/src/lib/products";
import axios from "axios";
import { fetchProductById, fetchEditProduct } from "@/src/lib/products";
import styles from "./page.module.css";
import { useParams, useRouter, notFound } from "next/navigation";



type FieldError = Partial<{
    title: string;
    price: string;
    image: string;
    description: string;
    category: string;
}>



export default function EditPage() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState<string>("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const [loading, setLoading] = useState(true);
    const [editLoading, setEditLoading] = useState(false);



    const [error, setError] = useState<string | null>(null);
    const [inputError, setInputError] = useState<FieldError>({});

    const { id } = useParams<{ id: string }>();
    const productId = Number(id);
    if (!Number.isFinite(productId) || productId <= 0) {
        return notFound();
    }

    const router = useRouter();
    const ctrlRef = useRef<AbortController | null>(null);


    const load = useCallback(async () => {

        ctrlRef.current?.abort();
        const ctrl = new AbortController();
        ctrlRef.current = ctrl;



        setLoading(true);
        setError(null);
        setInputError({});

        try {
            const data: RawProduct = await fetchProductById(productId, ctrl.signal);
            setTitle(data.title ?? "");
            setPrice(String(data.price ?? ""));
            setImage(data.image ?? "");
            setCategory(data.category ?? "");
            setDescription(data.description ?? "");

        } catch (e: unknown) {
            if (axios.isCancel(e)) return;
            if (axios.isAxiosError(e)) {
                setError(e?.message ?? "Loading of Product failed");
            } else {
                setError("Unknown Error please Refresh the page");
            }
        } finally {
            setLoading(false);
            if (ctrlRef.current === ctrl) ctrlRef.current = null;
        }

    }, [productId]);

    useEffect(() => {
        load();
        return () => ctrlRef.current?.abort()

    }, [load]);




    function validate(): FieldError {

        const err: FieldError = {};
        const p = Number(price);

        if (!title.trim()) err.title = "Title is required";
        if (!image.trim()) err.image = "Image URL is required";
        if (!Number.isFinite(p)) {
            err.price = "Price must be Number"
        } else if (p < 0) {
            err.price = "Price must be Possitive number!";
        }
        return err;
    }





    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setInputError({});
        setError(null);

        const err = validate();
        if (Object.keys(err).length > 0) {
            setInputError(err);
            return;
        }

        ctrlRef.current?.abort();
        const ctrl = new AbortController();
        ctrlRef.current = ctrl;
        setEditLoading(true);

        const p = Number(price);

        const body: NewProduct = {
            title: title.trim(),
            image: image.trim(),
            price: p,
            category: category.trim() || undefined,
            description: description.trim() || undefined,
        }

        try {

            const update: NewProduct = await fetchEditProduct(productId, body, ctrl.signal);
            if (update) {
                router.push(`/products/${productId}`)
            } else {
                router.refresh();
            }

        } catch (e: unknown) {
            if (axios.isCancel(e)) return;
            if (axios.isAxiosError(e)) {
                setError(e?.message ?? "Updating product failed");
            } else {
                setError("Unknow Error, try again!")
            }
        } finally {
            setEditLoading(false);
            if (ctrlRef.current == ctrl) ctrlRef.current = null;
        }
    }








    if (loading) return (
        <div className={styles.Loading}>
            <p className={styles.LoadingParagrap}>
                Loading...
            </p>
        </div>
    )

    return (
        <main className={styles.main}>
            {error && (
                <div>
                    <p>Error:{error} Please Reload</p>
                    <button onClick={() => router.refresh()} className={styles.reloadBtn}> Relaod</button>

                </div>
            )}

            <h1>Edit Product </h1>
            <form onSubmit={onSubmit}>
                <label htmlFor="title">
                    Title
                    <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Edit title" id="title"  onKeyDown={(e) =>{if(e.key === "Escape") setTitle("")} }/>
                    {inputError.title && <p className={styles.inputError}>{inputError.title}</p>}
                </label>

                <label htmlFor="image">
                    Image URL
                    <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Edit Image URL..." id="image" />
                    {inputError.image && <p className={styles.inputError}>{inputError.image}</p>}
                </label>

                <label htmlFor="price">
                    Price
                    <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Edit Price..." id="price" />
                    {inputError.price && <p className={styles.inputError}>{inputError.price}</p>}
                </label>

                <label htmlFor="category">
                    category
                    <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Edit category..." id="category" />
                </label>

                <label htmlFor="descrip">
                    description
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Edit description" id="descrip" />
                </label>


                <div className={styles.onSubmitBtn}>
                    <button type="submit">
                        {editLoading ? "Saving..." : "Save Product"}
                    </button>
                    <button onClick={() => router.push("/products")}>
                        Cancel

                    </button>
                </div>
            </form>
        </main>
    )


}