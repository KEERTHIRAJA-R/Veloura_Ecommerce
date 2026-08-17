import React, { useEffect, useMemo, useState } from "react";
import {
  Search, ShoppingBag, User, Heart, Plus, Minus, Trash2, X,
  ChevronRight, Package, LogOut, SlidersHorizontal, Menu, Check
} from "lucide-react";

type Product = {
  id:string; name:string; gender?:string; category:string; price:number;
  image:string; sizes:string[]; stock:number; description:string;
};
type CartItem = { id:string; qty:number; size?:string };
type UserType = { id:string; name:string; email:string; password:string; phone?:string; role:"customer"|"admin" };
type Order = { id:string; userId:string; items:CartItem[]; total:number; status:"Pending"|"Confirmed"|"Shipped"|"Delivered"|"Cancelled"; date:string; address?:any };

const CATALOG_VERSION="2026-08-17-v3";
const PRODUCTS:Product[] = [{"id":"1","name":"Sienna Satin Dress","gender":"Women","category":"Dresses","price":2499,"image":"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=1&product=1","sizes":["S","M","L","XL"],"stock":8,"description":"Sienna Satin Dress — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"2","name":"Ivory Linen Co-ord","gender":"Women","category":"Sets","price":2899,"image":"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=2&product=2","sizes":["S","M","L","XL"],"stock":5,"description":"Ivory Linen Co-ord — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"3","name":"Rose Pleated Midi","gender":"Women","category":"Dresses","price":2199,"image":"https://images.unsplash.com/photo-1539109136881-3f45e5f0d1a3?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=3&product=3","sizes":["S","M","L","XL"],"stock":6,"description":"Rose Pleated Midi — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"4","name":"Berry Wrap Dress","gender":"Women","category":"Dresses","price":2299,"image":"https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=4&product=4","sizes":["S","M","L","XL"],"stock":10,"description":"Berry Wrap Dress — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"5","name":"Champagne Cowl Dress","gender":"Women","category":"Dresses","price":2799,"image":"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=5&product=5","sizes":["S","M","L","XL"],"stock":4,"description":"Champagne Cowl Dress — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"6","name":"Mocha Lounge Co-ord","gender":"Women","category":"Sets","price":2499,"image":"https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=6&product=6","sizes":["S","M","L","XL"],"stock":8,"description":"Mocha Lounge Co-ord — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"7","name":"Petal Organza Dress","gender":"Women","category":"Dresses","price":2599,"image":"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=7&product=7","sizes":["S","M","L","XL"],"stock":6,"description":"Petal Organza Dress — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"8","name":"Black Bias Midi Dress","gender":"Women","category":"Dresses","price":2399,"image":"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=8&product=8","sizes":["S","M","L","XL"],"stock":9,"description":"Black Bias Midi Dress — a thoughtfully designed Veloura women piece balancing comfort, clean lines and contemporary style."},{"id":"9","name":"Noir Tailored Blazer","gender":"Men","category":"Blazers","price":3299,"image":"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=11&product=11","sizes":["S","M","L","XL"],"stock":3,"description":"Noir Tailored Blazer — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"10","name":"Cocoa Wide-Leg Trousers","gender":"Men","category":"Trousers","price":1799,"image":"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=12&product=12","sizes":["S","M","L","XL"],"stock":12,"description":"Cocoa Wide-Leg Trousers — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"11","name":"Midnight Oxford Shirt","gender":"Men","category":"Shirts","price":1899,"image":"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=13&product=13","sizes":["S","M","L","XL"],"stock":9,"description":"Midnight Oxford Shirt — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"12","name":"Charcoal Formal Blazer","gender":"Men","category":"Blazers","price":3499,"image":"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=14&product=14","sizes":["S","M","L","XL"],"stock":5,"description":"Charcoal Formal Blazer — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"13","name":"Stone Pleat Trousers","gender":"Men","category":"Trousers","price":1699,"image":"https://images.unsplash.com/photo-1496217590455-aa63a8350eea?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=15&product=15","sizes":["S","M","L","XL"],"stock":14,"description":"Stone Pleat Trousers — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"14","name":"Espresso Longline Jacket","gender":"Men","category":"Jackets","price":3199,"image":"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=16&product=16","sizes":["S","M","L","XL"],"stock":4,"description":"Espresso Longline Jacket — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"15","name":"Olive Utility Shirt","gender":"Men","category":"Shirts","price":1599,"image":"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=17&product=17","sizes":["S","M","L","XL"],"stock":11,"description":"Olive Utility Shirt — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"16","name":"Walnut Tailored Pants","gender":"Men","category":"Trousers","price":1999,"image":"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=18&product=18","sizes":["S","M","L","XL"],"stock":10,"description":"Walnut Tailored Pants — a thoughtfully designed Veloura men piece balancing comfort, clean lines and contemporary style."},{"id":"17","name":"Mini Rose Party Dress","gender":"Kids","category":"Girls","price":1499,"image":"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=21&product=21","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":8,"description":"Mini Rose Party Dress — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"18","name":"Little Linen Co-ord","gender":"Kids","category":"Sets","price":1599,"image":"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=22&product=22","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":7,"description":"Little Linen Co-ord — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"19","name":"Sky Blue Party Shirt","gender":"Kids","category":"Boys","price":1299,"image":"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=23&product=23","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":9,"description":"Sky Blue Party Shirt — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"20","name":"Tiny Explorer Jacket","gender":"Kids","category":"Jackets","price":1799,"image":"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=24&product=24","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":5,"description":"Tiny Explorer Jacket — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"21","name":"Rainbow Knit Cardigan","gender":"Kids","category":"Knitwear","price":1399,"image":"https://images.unsplash.com/photo-1506629905607-d9c297d8b4e6?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=25&product=25","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":6,"description":"Rainbow Knit Cardigan — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"22","name":"Classic Junior Trousers","gender":"Kids","category":"Trousers","price":1199,"image":"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=26&product=26","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":10,"description":"Classic Junior Trousers — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"23","name":"Daisy Summer Dress","gender":"Kids","category":"Girls","price":1299,"image":"https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=27&product=27","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":8,"description":"Daisy Summer Dress — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."},{"id":"24","name":"Little Gentleman Blazer","gender":"Kids","category":"Boys","price":1899,"image":"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85&ixlib=rb-4.1.0&v=28&product=28","sizes":["4Y","6Y","8Y","10Y","12Y"],"stock":4,"description":"Little Gentleman Blazer — a thoughtfully designed Veloura kids piece balancing comfort, clean lines and contemporary style."}];
const USERS:UserType[] = [
  {id:"u1",name:"Demo Customer",email:"customer@veloura.test",password:"password123",role:"customer"},
  {id:"u2",name:"Veloura Admin",email:"admin@veloura.test",password:"admin12345",role:"admin"}
];

const money=(n:number)=>`₹${n.toLocaleString("en-IN")}`;
function load<T>(key:string,fallback:T):T{try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch{return fallback}}
function save(key:string,value:any){localStorage.setItem(key,JSON.stringify(value))}

class AppErrorBoundary extends React.Component<{children:React.ReactNode},{hasError:boolean}>{
  constructor(props:{children:React.ReactNode}){super(props);this.state={hasError:false}}
  static getDerivedStateFromError(){return {hasError:true}}
  componentDidCatch(error:unknown){console.error("Veloura render error:",error)}
  render(){
    if(this.state.hasError){
      return <div className="fatal-error"><div><h1>VELOURA</h1><h2>Something went wrong.</h2><p>Reload the storefront to recover.</p><button className="primary" onClick={()=>location.reload()}>RELOAD</button></div></div>
    }
    return this.props.children
  }
}

export function StorefrontApp(){
 const [products,setProducts]=useState<Product[]>(load("products_"+CATALOG_VERSION,PRODUCTS));
 const [users,setUsers]=useState<UserType[]>(load("users",USERS));
 const [orders,setOrders]=useState<Order[]>(load("orders",[]));
 const [session,setSession]=useState(localStorage.getItem("session"));
 const [cart,setCart]=useState<CartItem[]>([]);
 const [wishlist,setWishlist]=useState<string[]>(load("wishlist",[]));
 const [page,setPage]=useState("home");
 const [gender,setGender]=useState("All");
 const [category,setCategory]=useState("All");
 const [query,setQuery]=useState("");
 const [selected,setSelected]=useState<Product|null>(null);
 const [authOpen,setAuthOpen]=useState(false);
 const [toast,setToast]=useState("");
 const [mobileMenu,setMobileMenu]=useState(false);

 const user=users.find(u=>u.id===session)||null;
 const collectionCounts={Women:products.filter(p=>p.gender==="Women").length,Men:products.filter(p=>p.gender==="Men").length,Kids:products.filter(p=>p.gender==="Kids").length};

 useEffect(()=>{if(session)setCart(load("cart_"+session,[]));else setCart([])},[session]);
 useEffect(()=>{if(session)save("cart_"+session,cart)},[cart,session]);
 useEffect(()=>save("wishlist",wishlist),[wishlist]);
 useEffect(()=>save("users",users),[users]);
 useEffect(()=>save("orders",orders),[orders]);
 useEffect(()=>save("products_"+CATALOG_VERSION,products),[products]);

 const filtered=useMemo(()=>{
  if(!Array.isArray(products)) return [];
  return products.filter((p:Product)=>{
    const matchesGender=gender==="All" || String(p.gender||"").trim().toLowerCase()===gender.toLowerCase();
    const matchesCategory=category==="All" || String(p.category||"").trim().toLowerCase()===category.toLowerCase();
    const text=`${p.name||""} ${p.category||""} ${p.gender||""}`.toLowerCase();
    return matchesGender && matchesCategory && text.includes(query.toLowerCase());
  });
},[products,gender,category,query]);

const cartCount=cart.reduce((a,c)=>a+c.qty,0);
 const total=cart.reduce((a,c)=>a+(products.find(p=>p.id===c.id)?.price||0)*c.qty,0);
 const categories=Array.from(new Set(products.filter(p=>gender==="All"||p.gender===gender).map(p=>p.category)));

 function go(next:string){setPage(next);setMobileMenu(false);window.scrollTo({top:0,behavior:"smooth"})}
 function note(message:string){setToast(message);window.setTimeout(()=>setToast(""),2200)}
 function openProduct(p:Product){setSelected(p);go("detail")}
 function addToCart(p:Product,size?:string){
   if(!user){setAuthOpen(true);return}
   if(p.stock<=0){note("This product is out of stock");return}
   const chosen=size||p.sizes[0];
   setCart(items=>{
     const existing=items.find(i=>i.id===p.id&&i.size===chosen);
     if(existing)return items.map(i=>i===existing?{...i,qty:Math.min(i.qty+1,p.stock)}:i);
     return [...items,{id:p.id,qty:1,size:chosen}];
   });
   note("Added to bag");
 }
 function changeQty(item:CartItem,qty:number){
   const p=products.find(x=>x.id===item.id); if(!p)return;
   if(qty<1){setCart(c=>c.filter(x=>x!==item));return}
   if(qty>p.stock){note(`Only ${p.stock} available`);return}
   setCart(c=>c.map(x=>x===item?{...x,qty}:x));
 }
 function toggleWishlist(id:string){
   setWishlist(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
   note(wishlist.includes(id)?"Removed from wishlist":"Saved to wishlist");
 }
 function login(email:string,password:string){
   const found=users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password);
   if(!found)return "Invalid email or password";
   localStorage.setItem("session",found.id);setSession(found.id);setAuthOpen(false);go(found.role==="admin"?"admin":"home");return "";
 }
 function signup(name:string,email:string,password:string){
   if(!name||!email||!password)return "All fields are mandatory";
   if(password.length<8)return "Password must contain at least 8 characters";
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return "Enter a valid email address";
   if(users.some(u=>u.email.toLowerCase()===email.toLowerCase()))return "Email is already registered";
   const u:UserType={id:"u"+Date.now(),name,email,password,role:"customer"};
   setUsers(x=>[...x,u]);localStorage.setItem("session",u.id);setSession(u.id);setAuthOpen(false);go("home");return "";
 }
 function logout(){localStorage.removeItem("session");setSession(null);setCart([]);go("home");note("Logged out successfully")}
 function checkout(address:any){
   if(!user){setAuthOpen(true);return}
   if(!cart.length){note("Your cart is empty");return}
   for(const item of cart){
     const p=products.find(x=>x.id===item.id);
     if(!p||p.stock<item.qty){note("Stock changed during checkout. Please review your cart.");go("cart");return}
   }
   const order:Order={id:"VL"+Date.now().toString().slice(-7),userId:user.id,items:[...cart],total,status:"Pending",date:new Date().toISOString(),address};
   setOrders(o=>[order,...o]);
   setProducts(ps=>ps.map(p=>{const item=cart.find(c=>c.id===p.id);return item?{...p,stock:p.stock-item.qty}:p}));
   setCart([]);go("confirmation");
   localStorage.setItem("lastOrder",JSON.stringify(order));
 }

 return <div className="app">
   <header className="header">
     <button className="mobile-menu" onClick={()=>setMobileMenu(v=>!v)}><Menu/></button>
     <button className="brand" onClick={()=>{setGender("All");setCategory("All");go("home")}}>VELOURA<span>STUDIO</span></button>
     <nav className={mobileMenu?"nav open":"nav"}>
       <button onClick={()=>go("home")}>HOME</button>
       <button onClick={()=>{setGender("Men");setCategory("All");go("catalog")}}>MEN</button>
       <button onClick={()=>{setGender("Women");setCategory("All");go("catalog")}}>WOMEN</button>
       <button onClick={()=>{setGender("Kids");setCategory("All");go("catalog")}}>KIDS</button>
     </nav>
     <div className="header-actions">
       {user?<button onClick={()=>go(user.role==="admin"?"admin":"profile")}><User/> <span>ACCOUNT</span></button>:<button onClick={()=>setAuthOpen(true)}><User/> <span>LOGIN</span></button>}
       {!user&&<button onClick={()=>setAuthOpen(true)}>SIGN UP</button>}
       {user&&<button onClick={logout}><LogOut/> <span>LOGOUT</span></button>}
     </div>
   </header>

   <div className="utility">
     <div className="searchbox"><Search/><input value={query} onChange={e=>{setQuery(e.target.value);if(page!=="catalog")go("catalog")}} placeholder="Search products, brands and styles"/><button onClick={()=>go("catalog")}>SEARCH</button></div>
     <div className="utility-actions">
       <button onClick={()=>go("wishlist")}><Heart/> WISHLIST <b>{wishlist.length}</b></button>
       <button onClick={()=>go("catalog")}><SlidersHorizontal/> FILTER</button>
       <button onClick={()=>go("cart")}><ShoppingBag/> CART <b>{cartCount}</b></button>
     </div>
   </div>

   {page==="home"&&<Home products={products} go={go} setGender={setGender} setCategory={setCategory} open={openProduct} add={addToCart} collectionCounts={collectionCounts}/>}
   {page==="catalog"&&<Catalog products={filtered} allProducts={products} gender={gender} setGender={setGender} category={category} setCategory={setCategory} categories={categories} query={query} setQuery={setQuery} open={openProduct} add={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist}/>}
   {page==="detail"&&selected&&<Detail product={selected} back={()=>go("catalog")} add={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist}/>}
   {page==="cart"&&<Cart products={products} cart={cart} changeQty={changeQty} total={total} go={go}/>}
   {page==="checkout"&&<Checkout total={total} submit={checkout}/>}
   {page==="confirmation"&&<Confirmation go={go}/>}
   {page==="orders"&&<Orders orders={orders.filter(o=>o.userId===session)} products={products}/>}
   {page==="wishlist"&&<Wishlist products={products} ids={wishlist} toggle={toggleWishlist} add={addToCart} open={openProduct}/>}
   {page==="profile"&&user&&<Profile user={user} go={go} logout={logout}/>}
   {page==="admin"&&user?.role==="admin"&&<Admin products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} users={users} logout={logout}/>}
   {["contact","help","about"].includes(page)&&<InfoPage type={page}/>}
   <Footer go={go}/>

   {authOpen&&<Auth close={()=>setAuthOpen(false)} login={login} signup={signup}/>}
   {toast&&<div className="toast">{toast}</div>}
 </div>
}

function Home({products,go,setGender,setCategory,open,add,collectionCounts}:any){
 const top=products.slice(0,6);
 return <main>
   <section className="hero">
     <div className="hero-slide hs1"><div><small>NEW SEASON · 2026</small><h1>Everyday pieces.<br/><i>Extraordinary feeling.</i></h1><p>Thoughtful fashion for every chapter of your day.</p><button onClick={()=>{setGender("Women");setCategory("All");go("catalog")}}>SHOP WOMEN <ChevronRight/></button></div></div>
     <div className="hero-slide hs2"><div><small>THE MEN'S EDIT</small><h1>Tailored<br/><i>with intent.</i></h1><p>Modern essentials made for confident everyday dressing.</p><button onClick={()=>{setGender("Men");setCategory("All");go("catalog")}}>SHOP MEN <ChevronRight/></button></div></div>
     <div className="hero-slide hs3"><div><small>MINI · MODERN · PLAYFUL</small><h1>Little looks,<br/><i>big personality.</i></h1><p>Comfort-first styles for little wardrobes.</p><button onClick={()=>{setGender("Kids");setCategory("All");go("catalog")}}>SHOP KIDS <ChevronRight/></button></div></div>
   </section>
   <section className="discount"><div><small>LIMITED-TIME OFFER</small><h2>UP TO <strong>30% OFF</strong></h2><p>Selected styles across Women, Men & Kids.</p></div><button onClick={()=>{setGender("All");setCategory("All");go("catalog")}}>SHOP THE SALE <ChevronRight/></button></section>
   <section className="section"><div className="section-title"><small>SHOP BY COLLECTION</small><h2>Find your edit</h2></div><div className="collection-cards">
     {["Women","Men","Kids"].map(g=><button onClick={()=>{setGender(g);setCategory("All");go("catalog")}}><span>{g.toUpperCase()}</span><small>{g==="Women"?"Elegant · Modern · Effortless":g==="Men"?"Tailored · Refined · Everyday":"Playful · Comfortable · Cool"}</small><b className="collection-count">{collectionCounts?.[g] ?? 0} PIECES</b></button>)}
   </div></section>
   <section className="section"><div className="section-title"><small>CURATED FOR YOU</small><h2>New arrivals</h2></div><div className="product-grid">{top.map((p:Product)=><ProductCard key={p.id} product={p} open={()=>open(p)} add={()=>add(p)} />)}</div></section>
   <section className="section"><div className="section-title"><small>WHAT EVERYONE IS LOVING</small><h2>Top selling</h2></div><div className="product-grid">{[...products].sort((a,b)=>b.stock-a.stock).slice(0,6).map((p:Product,i)=><div className="ranked" key={p.id}><span>0{i+1}</span><ProductCard product={p} open={()=>open(p)} add={()=>add(p)}/></div>)}</div></section>
 </main>
}

function Catalog({products,allProducts,gender,setGender,category,setCategory,categories,query,setQuery,open,add,wishlist,toggleWishlist}:any){
 return <main className="page"><small>THE COLLECTION</small><h1>{gender==="All"?"Shop all pieces":gender+" collection"}</h1>
   <div className="tabs">{["All","Women","Men","Kids"].map(g=><button className={gender===g?"active":""} onClick={()=>{setGender(g);setCategory("All")}}>{g}</button>)}</div>
   <div className="catalog-tools"><div className="category-scroll">{["All",...categories].map((c:string)=><button className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="mini-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search"/></div></div>
   {!products.length?<div className="empty"><Package/><h2>No products found</h2><p>Try another search or category.</p><button className="primary" onClick={()=>{setGender("All");setCategory("All");setQuery("")}}>VIEW ALL PRODUCTS</button></div>:<div className="product-grid">{products.map((p:Product)=><ProductCard key={p.id} product={p} open={()=>open(p)} add={()=>add(p)} wish={wishlist.includes(p.id)} toggleWish={()=>toggleWishlist(p.id)}/>)}</div>}
 </main>
}

function ProductCard({product,open,add,wish,toggleWish}:any){
 return <article className="product-card"><div className="product-image" onClick={open}><img src={product.image} onError={e=>{e.currentTarget.src="https://placehold.co/700x900?text=Veloura"}}/><button className={wish?"wish active":"wish"} onClick={e=>{e.stopPropagation();toggleWish?.()}}><Heart fill={wish?"currentColor":"none"}/></button>{product.stock===0&&<em>SOLD OUT</em>}{product.stock>0&&product.stock<=3&&<label>LOW STOCK</label>}</div><div className="product-info"><div><h3>{product.name}</h3><small>{product.gender} · {product.category}</small></div><strong>{money(product.price)}</strong></div><button className="add-btn" disabled={!product.stock} onClick={()=>add()}>{product.stock?"ADD TO BAG":"OUT OF STOCK"}</button></article>
}

function Detail({product,back,add,wishlist,toggleWishlist}:any){
 const [size,setSize]=useState(product.sizes[0]);
 return <main className="detail"><button className="back" onClick={back}>← BACK TO COLLECTION</button><div className="detail-grid"><div className="detail-image"><img src={product.image}/></div><div className="detail-copy"><small>{product.gender} · {product.category}</small><h1>{product.name}</h1><strong className="price">{money(product.price)}</strong><p>{product.description}</p><div className="stock">{product.stock?`${product.stock} available`:"Out of stock"}</div><h4>SELECT SIZE</h4><div className="sizes">{product.sizes.map((s:string)=><button className={size===s?"selected":""} onClick={()=>setSize(s)}>{s}</button>)}</div><div className="detail-actions"><button className="primary" disabled={!product.stock} onClick={()=>add(product,size)}>ADD TO BAG</button><button className="icon-action" onClick={()=>toggleWishlist(product.id)}><Heart fill={wishlist.includes(product.id)?"currentColor":"none"}/></button></div></div></div></main>
}

function Cart({products,cart,changeQty,total,go}:any){
 return <main className="page"><small>YOUR BAG</small><h1>Shopping cart</h1>{!cart.length?<div className="empty"><ShoppingBag/><h2>Your bag is empty</h2><button className="primary" onClick={()=>go("catalog")}>START SHOPPING</button></div>:<div className="cart-layout"><div>{cart.map((item:CartItem)=><div className="cart-row"><img src={products.find((p:Product)=>p.id===item.id)?.image}/><div><h3>{products.find((p:Product)=>p.id===item.id)?.name}</h3><small>Size {item.size||"Standard"}</small><p>{money(products.find((p:Product)=>p.id===item.id)?.price||0)}</p></div><div className="qty"><button onClick={()=>changeQty(item,item.qty-1)}><Minus/></button><b>{item.qty}</b><button onClick={()=>changeQty(item,item.qty+1)}><Plus/></button></div><button className="remove" onClick={()=>changeQty(item,0)}><Trash2/></button></div>)}</div><aside className="summary"><small>ORDER SUMMARY</small><h2>{money(total)}</h2><p>Shipping <b>Free</b></p><hr/><button className="primary wide" onClick={()=>go("checkout")}>CHECKOUT</button></aside></div>}</main>
}

function Checkout({total,submit}:any){
 const [form,setForm]=useState({name:"",phone:"",address:"",city:"Chennai",pincode:""});const [error,setError]=useState("");
 function place(){if(Object.values(form).some(v=>!v.trim()))return setError("All delivery fields are mandatory");if(!/^[6-9]\d{9}$/.test(form.phone))return setError("Enter a valid 10-digit mobile number");if(!/^\d{6}$/.test(form.pincode))return setError("Enter a valid 6-digit PIN code");setError("");submit(form)}
 return <main className="page narrow"><small>SECURE CHECKOUT</small><h1>Complete your order</h1><div className="checkout"><h2>Delivery details</h2>{Object.entries(form).map(([key,value])=><label>{key.toUpperCase()}<input value={value} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>)}{error&&<p className="error">{error}</p>}<button className="primary wide" onClick={place}>PLACE ORDER · {money(total)}</button></div></main>
}

function Confirmation({go}:any){const order:Order|null=load("lastOrder",null);return <main className="confirmation"><div><div className="check"><Check/></div><small>ORDER CONFIRMED</small><h1>Thank you for shopping with Veloura.</h1><p>Your order <b>#{order?.id||"VL0000000"}</b> has been placed successfully.</p><button className="primary" onClick={()=>go("orders")}>VIEW MY ORDERS</button><button className="secondary" onClick={()=>go("home")}>CONTINUE SHOPPING</button></div></main>}

function Orders({orders,products}:any){return <main className="page narrow"><small>ACCOUNT</small><h1>Order history</h1>{!orders.length?<div className="empty"><Package/><h2>No orders yet</h2></div>:orders.map((o:Order)=><div className="order-card"><div className="order-head"><b>#{o.id}</b><span>{new Date(o.date).toLocaleDateString("en-IN")}</span><strong>{money(o.total)}</strong></div><div className="timeline">{["Pending","Confirmed","Shipped","Delivered"].map((s,i)=><div className={["Pending","Confirmed","Shipped","Delivered"].indexOf(o.status)>=i?"done":""}><span>{i+1}</span><small>{s}</small></div>)}</div><div className="order-items">{o.items.map(i=><span>{products.find((p:Product)=>p.id===i.id)?.name} × {i.qty}</span>)}</div><em>{o.status}</em></div>)}</main>}

function Wishlist({products,ids,toggle,add,open}:any){const items=products.filter((p:Product)=>ids.includes(p.id));return <main className="page"><small>YOUR SAVED EDIT</small><h1>Wishlist</h1>{!items.length?<div className="empty"><Heart/><h2>Your wishlist is empty</h2></div>:<div className="product-grid">{items.map((p:Product)=><ProductCard product={p} open={()=>open(p)} add={()=>add(p)} wish={true} toggleWish={()=>toggle(p.id)}/>)}</div>}</main>}

function Profile({user,go,logout}:any){return <main className="page narrow"><small>ACCOUNT</small><h1>My profile</h1><div className="profile-card"><User/><h2>{user.name}</h2><p>{user.email}</p><button onClick={()=>go("orders")}>ORDER HISTORY</button><button onClick={logout}>LOG OUT</button></div></main>}

function Admin({products,setProducts,orders,setOrders,users,logout}:any){
 const revenue=orders.reduce((a:number,o:Order)=>a+o.total,0);const low=products.filter((p:Product)=>p.stock<4);
 return <main className="page"><div className="admin-heading"><div><small>CONTROL ROOM</small><h1>Admin dashboard</h1></div><button className="logout" onClick={logout}><LogOut/> LOG OUT</button></div>
 <div className="metrics"><div>{users.length}<small>USERS</small></div><div>{products.length}<small>PRODUCTS</small></div><div>{orders.length}<small>ORDERS</small></div><div>{money(revenue)}<small>REVENUE</small></div><div>{low.length}<small>LOW STOCK</small></div></div>
 <section className="admin-section"><small>INVENTORY ALERT</small><h2>Low-stock products</h2>{low.length?<div className="low-grid">{low.map((p:Product)=><div><b>{p.name}</b><span>{p.stock} left</span></div>)}</div>:<p>All products have healthy stock.</p>}</section>
 <section className="admin-section"><h2>Inventory</h2>{products.map((p:Product)=><div className="admin-row"><img src={p.image}/><span><b>{p.name}</b><small>{p.gender} · {p.category}</small></span><strong>{money(p.price)}</strong><button onClick={()=>{const value=window.prompt("Update stock",String(p.stock));if(value!==null&&!Number.isNaN(Number(value)))setProducts(products.map((x:Product)=>x.id===p.id?{...x,stock:Math.max(0,Number(value))}:x))}}>EDIT STOCK</button></div>)}</section>
 <section className="admin-section"><h2>Orders</h2>{orders.map((o:Order)=><div className="admin-order"><b>#{o.id}</b><span>{money(o.total)}</span><select value={o.status} onChange={e=>setOrders(orders.map(x=>x.id===o.id?{...x,status:e.target.value as Order["status"]}:x))}>{["Pending","Confirmed","Shipped","Delivered","Cancelled"].map(s=><option>{s}</option>)}</select></div>)}</section>
 </main>
}

function Auth({close,login,signup}:any){
 const [mode,setMode]=useState<"login"|"signup">("login");const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");
 function submit(){const e=mode==="login"?login(email,password):signup(name,email,password);if(e)setError(e)}
 return <div className="modal"><div className="auth"><button className="close" onClick={close}><X/></button><small>WELCOME TO VELOURA</small><h2>{mode==="login"?"Welcome back":"Join Veloura"}</h2>{mode==="signup"&&<label>FULL NAME<input value={name} onChange={e=>setName(e.target.value)}/></label>}<label>EMAIL<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>PASSWORD<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Minimum 8 characters"/></label>{error&&<p className="error">{error}</p>}<button className="primary wide" onClick={submit}>{mode==="login"?"LOGIN":"CREATE ACCOUNT"}</button><button className="switch" onClick={()=>{setMode(mode==="login"?"signup":"login");setError("")}}>{mode==="login"?"New here? Create an account":"Already registered? Sign in"}</button><p className="demo">Customer: customer@veloura.test / password123<br/>Admin: admin@veloura.test / admin12345</p></div></div>
}

function InfoPage({type}:any){
 const data:any={contact:["CONTACT","We'd love to hear from you.","hello@veloura.test · +91 90000 00000","Mon–Sat · 10:00–18:00"],help:["HELP CENTRE","Need a little help?","Orders, returns, shopping and account guidance.","Use your account to review orders and keep your saved edit."],about:["OUR STORY","Less, but better.","Veloura is a boutique concept built around thoughtful fashion and calm digital experiences.","Designed for the modern wardrobe."]}[type];
 return <main className="info-page"><small>{data[0]}</small><h1>{data[1]}</h1><p>{data[2]}</p><div className="info-box"><h3>{type==="contact"?"Get in touch":type==="help"?"Quick help":"Our promise"}</h3><p>{data[3]}</p>{type==="contact"&&<><input placeholder="Your name"/><input placeholder="Email address"/><textarea placeholder="How can we help?"/><button className="primary">SEND MESSAGE</button></>}</div></main>
}

function Footer({go}:any){return <footer><div className="marquee">VELOURA STUDIO · CONSIDERED STYLE · NEW SEASON 2026 · VELOURA STUDIO · CONSIDERED STYLE · NEW SEASON 2026 ·</div><div className="footer-grid"><div><b className="footer-logo">VELOURA</b><p>Quiet luxury, thoughtful silhouettes and pieces designed to stay with you.</p></div><div><h4>SHOP</h4><button onClick={()=>go("catalog")}>All collection</button><button onClick={()=>go("cart")}>Your bag</button><button onClick={()=>go("wishlist")}>Wishlist</button></div><div><h4>HELP</h4><button onClick={()=>go("help")}>Help centre</button><button onClick={()=>go("contact")}>Contact us</button><button onClick={()=>go("about")}>About Veloura</button></div><div><h4>STAY IN THE LOOP</h4><p>Monthly edits, early access and styling notes.</p><div className="newsletter"><input placeholder="Your email"/><button onClick={()=>alert("Thank you for joining Veloura.")}>JOIN</button></div></div></div><div className="footer-bottom">© 2026 Veloura Studio <span>Secure shopping · Considered design</span></div></footer>
}

export default function App(){return <AppErrorBoundary><StorefrontApp/></AppErrorBoundary>}
