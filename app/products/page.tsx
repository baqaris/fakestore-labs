"use client";

import { useEffect,useState,useDeferredValue,useMemo, useRef, useCallback } from "react";
import axios from "axios";
import  {type RawProduct, fetchProduct  } from "@/src/lib/products";
import Link from "next/link";
import styles from "./page.module.css";
import ProductCard from "@/src/components/ProductCard/ProductCard";

type SorKey = "price_asc" | "price_desc" |"title_asc" | "title_desc";

export default function ProductPage(){
    const [data,  setData] = useState<RawProduct[]>([]);
    const [ sort, setSort] = useState<SorKey>("price_asc");
    const [loading, setLoading] = useState(false);
    const [ search, setSearch] = useState("");
    const [error, setError] = useState<string | null>(null);

    const ctrlRef = useRef<AbortController |null>(null);

    function filter(list:RawProduct[], query:string){
        const ser = query.trim().toLowerCase();
        if(!ser) return list;
        return list.filter((p)=> p.title.toLowerCase().includes(ser));
    }


    const load = useCallback(async()=>{
        ctrlRef.current?.abort();
        const ctrl = new AbortController();
        ctrlRef.current = ctrl;
        try{
            setLoading(true);
            setError(null);
            const res = await fetchProduct(ctrl.signal);
            setData(res);
        }catch(e:unknown){
            if(axios.isCancel(e)) return;
            if(axios.isAxiosError(e)){
                setError(e?.message ?? "Loading products failed")
            }else{
                setError("wrong action")
            }
        }finally{
            setLoading(false);
            if(ctrlRef.current === ctrl) ctrlRef.current = null;
        }
    },[])

    useEffect(()=>{
        load()
        return()=> ctrlRef.current?.abort()
    },[load])

    const dSearch = useDeferredValue(search);
    const sortProduct = useMemo(()=>{
        const list = filter(data, dSearch);
        return[...list].sort((a,b)=>{
            switch(sort){
                case "price_asc" : return a.price -b.price;
                case "price_desc" : return b.price -a.price;
                case "title_asc" : return a.title.localeCompare(b.title);
                case "title_desc": return b.title.localeCompare(a.title);
            }
        })
    },[data, dSearch ,sort]);

    const catProd = useMemo<[string, RawProduct[]][]>(()=>{
        const map = new Map<string , RawProduct[]>();
        for(const p of sortProduct){
            const cat = p.category ?? "Uncategorized";
            const list = map.get(cat) ?? [];
            list.push(p);
            map.set(cat, list)
        }
        return Array.from(map.entries())
    },[sortProduct]);

    if(loading) return(
        <div>
            <p>Loading...</p>
        </div>
    )

    if(error) return(
        <div className={styles.error}> 
            <p>Error: {error}</p>
            <Link href="/products"></Link>
            
        </div>
    )

    return(
        <main className={styles.main}>
            <div>
                <div>
                    <input type="text" onChange={(e)=> setSearch(e. target. value)} placeholder="Search..." onKeyDown={(e)=>{
                        if(e.key === "Escape") setSearch("")
                    }}
                value={search}
                />
                <button onClick={()=> setSearch("")} className={styles.clearBtn}>Clear</button>
                </div>

                <div>
                    <select value={sort} onChange={(e)=> setSort(e.target.value as SorKey)}>
                        <option value="price_asc">Price down</option>
                        <option value="price_desc">Price Up</option>
                        <option value="title_asc">A/Z</option>
                        <option value="title_desc">Z/A</option>
                    </select>
                </div>
                <div>
                    {catProd.map(([cat, item])=>(
                        <div key={cat}>
                            <p>{cat}</p>
                            <ul>
                                {item.map((p)=>(
                                    <li key={p.id}>
                                        <ProductCard p={p}/>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    {!loading && !error && search.trim() && sortProduct.length === 0 &&(
                        <p>no result!</p>
                    )}
                </div>
            </div>
        </main>
    )



}