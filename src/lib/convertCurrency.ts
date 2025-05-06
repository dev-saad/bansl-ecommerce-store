// lib/convertCurrency.ts
export async function convertCurrency(
 amount: number,
 from: string,
 to: string
) {
 if (from === to) return amount;

 const res = await fetch(
  ` https://v6.exchangerate-api.com/v6/a3050cbfbf1b06f1b0f6a292/pair/${from}/${to}/${amount}`
 );

 const data = await res.json();
 return data?.conversion_result;
}
