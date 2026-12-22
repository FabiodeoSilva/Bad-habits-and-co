import {Compare} from "./picker";
import {selections} from "@/lib/discovery";
export const metadata={title:"Compare"};
export default async function Page({searchParams}:{searchParams:Promise<{ids?:string|string[]}>}){
 const {ids}=await searchParams;
 return <Compare initial={selections(typeof ids==="string"?ids:"")}/>;
}
