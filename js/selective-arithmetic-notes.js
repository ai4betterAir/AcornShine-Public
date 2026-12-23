// Public teaching notes. Practice and test answers remain on the server.
const notes={
 sel_addition_advanced:[
  ['Mental compensation','Round a number to a convenient ten, hundred or thousand. Add the rounded number first, then undo the rounding. Estimate to check whether the exact answer is sensible.'],
  ['Column addition','Align ones under ones, tens under tens, and so on. Regroup whenever a column reaches ten. Add several terms efficiently by pairing them.'],
  ['Decimals and money','Align decimal points, not the last printed digits. With money, converting dollars to cents makes the calculation exact.'],
  ['Missing addends','Use the total minus the known parts to find an unknown part. Check by adding all the parts together.'],
  ['Multi-step comparison','Write an expression for each amount. A quantity that is more than another must be added to that quantity, not merely to the first amount.']
 ],
 sel_subtraction_advanced:[
  ['Compensation','Subtract a friendly rounded amount first. If you subtracted too much, add the difference back.'],
  ['Regrouping across zeros','Align place values. When a digit cannot be subtracted, trade from the nearest non-zero place and carry the trades through every zero.'],
  ['Decimal subtraction','Keep units and decimal positions aligned. In money problems, subtract the total expenditure in cents.'],
  ['Working backwards','Undo operations in reverse order. The inverse of subtracting is adding, and the inverse of adding is subtracting.'],
  ['Comparison chains','Draw a bar for each quantity. When the difference between two quantities is given, identify the reference quantity before subtracting. Transfers change the difference by twice the transferred amount.']
 ],
 sel_multiplication_advanced:[
  ['Distributive strategy','Split a factor into convenient parts. For example, multiplying by 29 means multiplying by 30 and subtracting one copy of the original number.'],
  ['Long multiplication','Multiply by the ones, then tens, then hundreds as needed. Keep the place value in each partial product and add the partial products.'],
  ['Decimal multiplication','Use exact place-value reasoning. A tenth times a tenth is a hundredth. For money multiplied by a whole number, calculate in cents.'],
  ['Missing factor','When a product and one factor are known, divide to find the missing factor. In grouped problems calculate the number of objects in one complete group first.'],
  ['Scaling and multi-step products','Track which quantities change. If both dimensions grow, include both changes; multiplying one dimension alone is not enough.']
 ],
 sel_division_advanced:[
  ['Chunking','Break the dividend into convenient multiples of the divisor. Divide the chunks separately, then add their quotients. Check using multiplication.'],
  ['Remainders in context','A remainder can mean one extra vehicle, an incomplete pack, or a quantity left over. Read the question before deciding whether to round up or down.'],
  ['Decimal division','Work in matching units. Convert dollars to cents for an equal share, divide, then convert back.'],
  ['Quotient and remainder','Dividend = divisor × quotient + remainder. A valid non-negative remainder is always less than the divisor.'],
  ['Multi-stage equal sharing','Find the total number of groups or divide one stage at a time. Remove amounts that are not to be shared before dividing.']
 ]
};
export function mount({topic,title,panel,esc,url,examples,teaching}){
 const list=notes[topic];
 panel.innerHTML='<div class="mr-row"><b>Selective-level methods</b><span class="mr-badge">Hard · Expert · Champion</span></div>'+
  '<h3>'+esc(title)+': strategies and worked examples</h3><p>Study each method, then try an independent practice set. Explain your reasoning and check your answer using the inverse operation or an estimate.</p>'+
  list.map(([name,explain],i)=>'<article class="mr-review" style="padding:1rem;margin:1rem 0;border:1px solid #dce6dc;border-radius:14px"><h3>'+esc(name)+'</h3><p>'+esc(explain)+'</p><details><summary>Worked example</summary>'+teaching(examples[i])+'</details></article>').join('')+
  '<div class="mr-actions"><a class="gold" href="'+url(topic,'practice')+'">Practise '+esc(title)+'</a><a class="navy" href="'+url(topic,'mock')+'">Take a test</a></div>';
}
