// Preloaded only in the isolated checkout test server.
const original=globalThis.fetch;
let reads=0;
globalThis.fetch=async (input,init)=>{
 const url=typeof input==="string"?input:input.url;
 if(!url?.startsWith("https://fixture.myshopify.com/"))return original(input,init);
 if(!JSON.parse(init.body).query.includes("query Selection"))throw Error("Unexpected mutation");
 reads++;
 const products=Array.from({length:11},(_,i)=>({
   title:"Item "+i,
   variants:{nodes:Array.from({length:10},(_,j)=>({
     id:"gid://shopify/ProductVariant/"+(1+i*10+j),title:"Option "+j,availableForSale:true,
     price:{amount:reads===1?"10.00":"12.00",currencyCode:"USD"}
   }))}
 }));
 return Response.json({data:{products:{nodes:products}}});
};
