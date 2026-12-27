export const lineLimit=100;
export type Counts=Record<string,number>;

export function restoreSelection(raw:string|null,items:{id:string;available:boolean}[]):Counts{
  const counts:Counts={};
  try{
    const saved=JSON.parse(raw??"{}");
    let remaining=lineLimit;
    for(const {id,available} of items){
      const n=saved?.[id];
      if(available && Number.isInteger(n) && n>0 && n<=99 && remaining>0){
        counts[id]=n;
        remaining--;
      }
    }
  }catch{return {}}
  return counts;
}
