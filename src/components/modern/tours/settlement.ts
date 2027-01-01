export const money = (n: number) => '¥' + n.toLocaleString('en-US');

// Match by order reference, never by row position. The second period changes both the
// orders and the pattern of missing, partial and duplicate transfers.
export function reconcile(zh: boolean, week: number, minimum: number) {
  const names = zh ? ['松屿设计','山木书店','方舟影像','南风咖啡','云间酒店','白鹭画室','原野户外','月港书房']
    : ['Pine Studio','Elm Books','Ark Films','South Café','Cloud Inn','Egret Art','Field Gear','Moon Books'];
  const orders = Array.from({length:24}, (_,i) => ({
    id: 'SO-' + (1041 + week*24 + i),
    client: names[(i+week*3)%names.length],
    date: '06/' + String(1+week*7+Math.floor(i/4)).padStart(2,'0'),
    due: 480+((i*337+week*111+35)%420)*10,
  }));
  const payments = orders.flatMap(({id, due, date},i) => {
    if (i === (week ? 4 : 1)) return [];
    const received = i === (week ? 0 : 3) ? due-(week ? 220 : 80) : due;
    const transfer = {id, date, received};
    return i === (week ? 7 : 5) ? [transfer,transfer] : [transfer];
  }).sort((a,b) => a.date.localeCompare(b.date) || b.id.localeCompare(a.id));
  const rows = orders.map(order => {
    const matches = payments.filter(t => t.id===order.id);
    const paid = matches.reduce((sum,t) => sum+t.received,0);
    const gap = order.due-paid;
    const issue = !matches.length ? zh ? '未到账' : 'Missing' : matches.length>1 ? zh ? '重复到账' : 'Duplicate' : zh ? '少付' : 'Underpaid';
    return {...order, paid, gap, issue};
  }).filter(row => Math.abs(row.gap) >= minimum);
  const drafts = rows.map(({id,client,due,paid,gap}) => {
    const request = gap<0 ? zh ? '发现两笔相同的入账，请帮忙核实是否重复付款。' : 'We see two equal payments. Could you check for a duplicate?'
      : zh ? `尚有 ${money(gap)} 未到账，请帮忙确认付款进度。如已支付，烦请提供回单。` : `Could you confirm the balance of ${money(gap)} or share the transfer receipt?`;
    return zh ? `${client}团队，你好！\n\n本周核对订单 ${id} 时，我们发现应收 ${money(due)}，实际到账 ${money(paid)}。${request}\n\n谢谢！\n江湾商店 · 财务组`
      : `Hello ${client},\n\nWe received ${money(paid)} of ${money(due)} for ${id}. ${request}\n\nRiver Shop · Finance`;
  });
  return {orders,payments,rows,drafts};
}
