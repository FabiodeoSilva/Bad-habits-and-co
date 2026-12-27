"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { site } from "@/config/site";
import { lineId } from "@/lib/basket";
import { Actions } from "./basket";

const samples: Record<string,string> = {
  Moss:"#405b3c", Navy:"#203655", Claret:"#811b39", Charcoal:"#383635",
  Walnut:"#845032", Black:"#171717", Coral:"#ff7056", Ice:"#ade8ff", Amber:"#fcc039",
};

export function FinishPicker({slug,options}:{slug:string;options:string[]}) {
  const query = useSearchParams();
  const selected = options.find(value=>value===query.get("finish")) ?? options[0];
  const copy = site.optionCopy[slug];
  function select(value:string) {
    const url = new URL(location.href);
    url.searchParams.set("finish",value);
    history.replaceState(null,"",url);
  }
  const id = lineId(slug,options,selected);
  return <>
    <fieldset id="finishes">
      <legend>{copy?.label ?? "Finish"} · {selected}</legend>
      <p>{copy?.line}</p>
      <div className="finish-options">
        {options.map(value=><label key={value}>
          <input type="radio" name="finish" value={value} checked={selected===value}
            onChange={()=>select(value)} />
          <span aria-hidden="true" style={{backgroundColor:samples[value]}}/>
          {value}
        </label>)}
      </div>
      <small>Illustrative colors. Actual shade not confirmed.</small>
    </fieldset>
    <Actions key={id} id={id}/>
    <Link className="underlink" href={"/compare?ids="+slug+"&finish-"+slug+"="+encodeURIComponent(selected)}>Compare <span className="diagonal" aria-hidden="true">↗</span></Link>{" "}
  </>;
}
