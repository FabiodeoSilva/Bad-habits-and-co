import {Discover} from "@/components/discover";
import {rooms} from "@/lib/discovery";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return rooms.map(x=>({slug:x.id}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;
 return {title:rooms.find(x=>x.id===slug)?.name};
}
export default async function Page({params}:Props){return <Discover type="rooms" slug={(await params).slug}/>}
