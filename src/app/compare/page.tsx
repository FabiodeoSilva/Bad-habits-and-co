import {Compare} from "./picker";
import {connection} from "next/server";
export const metadata={title:"Compare"};
export default async function Page(){
 await connection();
 return <Compare/>;
}
