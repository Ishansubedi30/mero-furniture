const $=s=>s.split('|');
const prods=$('Sagarmatha 3-seat sofa;Rs. 68,000;In Stock|Sheesham dining table;Rs. 54,500;Low Stock|Queen storage bed;Rs. 72,000;In Stock|Oak study desk;Rs. 18,900;Made to Order|Lounge armchair;Rs. 24,000;In Stock|Sliding wardrobe;Price on quotation;Made to Order|Coffee table;Rs. 12,500;Out of Stock|Bookshelf;Rs. 15,800;In Stock');
const cats='Sofas;Living room seating|Beds;Storage and classic frames|Tables;Dining, coffee and study|Chairs;Dining and lounge|Wardrobes and cabinets;Fitted and free-standing|Office furniture;Desks and storage';
const svc='Custom furniture;Built to your size and finish|Design consultation;Help planning a room|Delivery;Scheduled to your door|Installation;Assembly on site|Repair;Restore what you own';
const reviews=`<div class="grid">${$('Asha Shrestha;The bookshelf fit neatly in the study.|Nima Lama;The armchair arrived in good condition.').map(x=>{let [n,t]=x.split(';');return P(`<span class="stars">${I('star').repeat(5)}</span>`,`<p>${t}</p><br>${n}, verified purchase`)}).join('')}</div>`;
const tl=`<ul class="tl">${$('Submitted, 12 Dec, order received|Confirmed, 13 Dec, stock reserved|In Production, 16 Dec, finishing|Dispatched, pending|Delivered, pending').map((x,i)=>`<li class="${i<3?'done':''}">${x}</li>`).join('')}</ul>`;
const items=T('Item|Qty|Unit price|Total',['Sheesham dining table|1|Rs. 54,500|Rs. 54,500','Lounge armchair|2|Rs. 24,000|Rs. 48,000']);
const sum='<p>Subtotal: Rs. 102,500<br>Delivery: Rs. 1,500<br>Discount: Rs. 0<br>Tax/fees: Rs. 0 (preview)</p><h3>Total: Rs. 104,000</h3>';
const orders=['MF-1042|Asha Shrestha|12 Dec|Rs. 104,000|In Production|Partially Paid|Samira Thapa','MF-1041|Bikash Gurung|11 Dec|Rs. 72,000|Awaiting Payment|Unpaid|Rohan Karki','MF-1038|Asha Shrestha|4 Dec|Rs. 18,900|Delivered|Paid|Samira Thapa','MF-1021|Nima Lama|2 Dec|Rs. 24,000|Delivered|Refund Pending|Rohan Karki','MF-0988|Asha Shrestha|2 Nov|Rs. 15,800|Delivered|Paid|Samira Thapa'];
const OC='Order|Customer|Date|Total|Status|Payment|Assigned';
const mine=['MF-1042|Standard|12 Dec|Rs. 104,000|In Production|Partially Paid','MF-1038|Standard|4 Dec|Rs. 18,900|Delivered|Paid','MF-0988|Standard|2 Nov|Rs. 15,800|Delivered|Paid'];
const orderItems={
 'MF-1042':items,
 'MF-1041':T('Item|Qty|Unit price|Total',['Queen storage bed|1|Rs. 72,000|Rs. 72,000']),
 'MF-1038':T('Item|Qty|Unit price|Total',['Oak study desk|1|Rs. 18,900|Rs. 18,900']),
 'MF-1021':T('Item|Qty|Unit price|Total',['Lounge armchair|1|Rs. 24,000|Rs. 24,000']),
 'MF-0988':T('Item|Qty|Unit price|Total',['Bookshelf|1|Rs. 15,800|Rs. 15,800'])
};
const orderHistory={
 'MF-1042':tl,
 'MF-1041':'<ul class="tl"><li class="done">Submitted, 11 Dec</li><li class="done">Awaiting payment</li><li>Delivery scheduling after payment</li></ul>',
 'MF-1038':'<ul class="tl"><li class="done">Submitted, 1 Dec</li><li class="done">Confirmed, 2 Dec</li><li class="done">Delivered, 4 Dec</li></ul>',
 'MF-1021':'<ul class="tl"><li class="done">Submitted, 1 Dec</li><li class="done">Delivered, 2 Dec</li><li class="done">Refund requested, 9 Dec</li><li>Partial refund pending</li></ul>',
 'MF-0988':'<ul class="tl"><li class="done">Submitted, 1 Nov</li><li class="done">Confirmed, 1 Nov</li><li class="done">Delivered, 2 Nov</li></ul>'
};
const orderPayment={
 'MF-1042':'Rs. 30,000 received by bank transfer; Rs. 74,000 balance due.',
 'MF-1041':'No payment received; Rs. 72,000 due before delivery scheduling.',
 'MF-1038':'Paid in full: Rs. 18,900 by cash.',
 'MF-1021':'Paid Rs. 24,000 by cash; Rs. 18,000 partial refund pending.',
 'MF-0988':'Paid in full: Rs. 15,800 online.'
};
const orderDelivery={
 'MF-1042':'Home delivery scheduled for 24 Dec.',
 'MF-1041':'Delivery not scheduled until payment is received.',
 'MF-1038':'Delivered on 4 Dec.',
 'MF-1021':'Delivered on 2 Dec.',
 'MF-0988':'Delivered on 2 Nov.'
};
const orderInfo=id=>{const row=orders.find(x=>x.startsWith(id+'|'));if(!row)return null;const [number,customer,date,total,status,payment,assigned]=row.split('|');return {number,customer,date,total,status,payment,assigned,items:orderItems[number],timeline:orderHistory[number],paymentDetails:orderPayment[number],deliveryDetails:orderDelivery[number]}};
const MC='Number|Type|Date|Total|Status|Payment';
const chat=who=>Two(P('Conversations',`<p><b>Order MF-1042</b><br>Delivery date question</p><hr><p><b>Request CR-207</b><br>Wood finish options</p>`),P('Order MF-1042',`<p><b>${who}</b>, 10:15: Can delivery be on Saturday?</p><p><b>Reply</b>, 11:02: We will confirm the slot today.</p><br>${F('Message:area|Attachment:file','Send message')}`));
const policies=$('Delivery|Payment|Cancellation|Returns|Privacy|Terms');
const prodT=['MF-TB-014|Sheesham dining table|Tables|Rs. 54,500|Low Stock|Published','MF-SF-003|Sagarmatha 3-seat sofa|Sofas|Rs. 68,000|In Stock|Published','MF-BD-021|Queen storage bed|Beds|Rs. 72,000|In Stock|Published','MF-DS-008|Oak study desk|Office|Rs. 18,900|In Stock|Published','MF-CH-006|Lounge armchair|Chairs|Rs. 24,000|In Stock|Published','MF-WR-004|Sliding wardrobe|Wardrobes|Price on quotation|Made to Order|Published','MF-TB-021|Coffee table|Tables|Rs. 12,500|Out of Stock|Published','MF-SH-011|Bookshelf|Office|Rs. 15,800|In Stock|Published'];
