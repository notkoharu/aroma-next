const reviews = [{name:'Олена',rating:5,text:'Смачна кава!'},{name:'Іван',rating:4,text:'Приємна атмосфера.'}];
export default function Home() {
  const rating = reviews.reduce((sum,r)=>sum+r.rating,0)/reviews.length;
  return <main><h1>Кав’ярня Aroma</h1><p>Кава та десерти</p><h2>Рейтинг: {rating.toFixed(1)} / 5</h2><h2>Відгуки</h2>{reviews.map(r=><article key={r.name}><h3>{r.name} — {r.rating}/5</h3><p>{r.text}</p></article>)}<small>Демонстраційні дані</small></main>;
}
