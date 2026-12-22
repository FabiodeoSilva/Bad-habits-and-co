import {Discover} from "@/components/discover";
import {collections} from "@/lib/discovery";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return collections.map(x=>({slug:x.id}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;
 return {title:collections.find(x=>x.id===slug)?.name};
}
export default async function Page({params}:Props){return <Discover type="collections" slug={(await params).slug}/>}
