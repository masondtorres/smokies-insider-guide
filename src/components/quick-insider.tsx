import Link from "next/link";
import { picks, towns, cravings, fun, food, activities, sights } from "@/data/quick-insider";
import s from "./quick-insider.module.css";
type Lane = "eat"|"do"|"see";
type Query = Record<string,string|string[]|undefined>;
const doors = [["eat","Eat","Barbecue, breakfast or a quick bite."],["do","Do","A show, a ride or something with the kids."],["see","See","A river walk, mountain views or a quick stop."]] as const;
function Chips({items,active,href,label}:{items:readonly (readonly [string,string])[];active?:string;href:(key:string)=>string;label:string}) {
return <nav className={s.chips} aria-label={label}>{items.map(([key,name])=><Link key={key} aria-current={key===active?"page":undefined} href={href(key)}>{name}</Link>)}</nav>;
}
function Picks({ids}:{ids:string[]}) {
return <ul className={s.cards} role="list">{ids.map(id=>{const p=picks[id];return <li key={id}><p className={s.tag}>{p.label}</p><h3>{p.name}</h3><p>{p.why}</p>{p.note&&<p className={s.note}>{p.note}</p>}<div className={s.actions}><a href={p.url}>{p.cta}</a><a href={"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(p.address)}>Directions<span className={s.sr}> to {p.name}</span></a>{p.tickets&&<a href={p.tickets}>Tickets</a>}</div></li>;})}</ul>;
}
export function QuickHome() {
return <main className={s.shell}><section className={s.hero}><p className={s.tag}>Gatlinburg and the Smokies</p><h1>What sounds good right now?</h1><p>Find your next stop in Gatlinburg, Pigeon Forge, Sevierville or Townsend.</p><nav className={s.doors} aria-label="Find your next stop">{doors.map(([key,name,description])=><Link href={"/"+key} key={key}><strong>{name}</strong><span>{description}</span></Link>)}</nav></section><nav className={s.extras} aria-label="More help"><Link href="/deals">Look for deals</Link><Link href="/today">Check conditions</Link><Link href="/start-planning">Plan a day</Link></nav></main>;
}
export function QuickLane({lane,query,children}:{lane:Lane;query:Query;children?:React.ReactNode}) {
const town = towns.find(([id])=>id===query.town);
const craving = cravings.find(([id])=>id===query.want);
const activity = fun.find(([id])=>id===query.want);
const ids = lane==="eat" ? (town ? food[town[0]][craving?.[0]??"any"] : ["food","bennett","applewood","peace"]) : lane==="do" ? activities[activity?.[0]??"kids"] : sights;
return <main className={s.shell}><nav className={s.trail} aria-label="Quick guide"><Link href="/">Home</Link>{doors.map(([key,name])=><Link key={key} href={"/"+key} aria-current={key===lane?"page":undefined}>{name}</Link>)}</nav>
<section className={s.intro}><p className={s.tag}>Find your next stop</p><h1>{lane==="eat"?"Where are you eating?":lane==="do"?"What sounds fun?":"What’s worth a stop?"}</h1>
<p>{lane==="eat" ? "Browse a few local picks below, or choose your town to narrow the list." :
  lane==="do" ? "Pick what your group is in the mood for. Start with one good stop instead of crossing town all day." :
  "Start with a river walk, mountain view or a scenic stop you can fit into the day you already have."}</p>
{lane==="eat"&&<Chips label="Choose a town" items={towns} active={town?.[0]} href={id=>"/eat?town="+id+(craving?"&want="+craving[0]:"")}/>}
{lane==="do"&&<Chips label="Choose something to do" items={fun} active={activity?.[0]??"kids"} href={id=>"/do?want="+id}/>}</section>
{lane==="eat"&&town&&<section className={s.step}><h2>What sounds good?</h2><Chips label="Choose a craving" items={cravings} active={craving?.[0]??"any"} href={id=>"/eat?town="+town[0]+"&want="+id}/><div className={s.actions}><Link href="/eat">See picks in all four towns</Link></div></section>}
{ids.length>0&&<section className={s.results}><h2>{lane==="eat"? (town ? `${craving&&craving[0]!=="any"?craving[1]:"Places to eat"} in ${town[1]}` : "One place to start in each town"):lane==="do"?(activity?.[1]??"Shows with little kids"):"A few stops to start with"}</h2><Picks ids={ids}/><p className={s.note}>{lane==="eat"?"Check today’s hours, menu and wait before you go.":"Check hours, tickets and prices before you go."} <Link href="/deals">Look for current offers</Link>.</p></section>}
{lane==="eat"&&town&&ids.length===0&&<section className={s.step}><h2>No confirmed match in {town[1]} yet.</h2><p>{craving?.[0]==="vegan"?"We don’t list a dish as vegan unless we can confirm it. Try the Pigeon Forge vegan option below, or see all food picks for this town.":"Try another craving, or see all food picks for this town."}</p><div className={s.actions}><Link href={"/eat?town="+town[0]}>All food picks in {town[1]}</Link>{craving?.[0]==="vegan"&&town[0]!=="pigeon-forge"&&<Link href="/eat?town=pigeon-forge&want=vegan">Vegan option in Pigeon Forge</Link>}</div></section>}
<nav className={s.guideLinks} aria-label="Keep planning">
  <Link href="/today">Check today’s conditions</Link>
  <Link href={lane==="eat"?"/go/parking":lane==="do"?"/rainy-day":"/scenic-drives"}>{lane==="eat"?"Find parking":lane==="do"?"Plan for rain":"Compare scenic drives"}</Link>
  <Link href="/start-planning">Build a day plan</Link>
</nav>
{children&&<details className={s.more}><summary>Browse the full {lane==="eat"?"food guide":lane==="do"?"things-to-do guide":"sightseeing guide"}</summary>{children}</details>}</main>;
}