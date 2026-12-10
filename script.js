// محرك العرض: بيملا القالب بالبيانات ويحدّثه مع كل تغيير
class DCLogic {
  constructor(props) { this.props = props; this.updaters = []; }
  setState(next) {
    Object.assign(this.state, typeof next === 'function' ? next(this.state) : next);
    this.render();
  }
  render() { this.values = this.renderVals(); this.updaters.forEach((f) => f()); }
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { cat: 0, sent: false, dateText: '', cart: {}, dName: '', dPhone: '', dAddr: '', dNote: '' };
  }
  renderVals() {
    const cats = [
      { label: 'كريبات الفرايد تشكين', items: [
        { name: 'كريسبي فريش', en: 'Crispy fresh', price: 135, desc: 'موتزريلا - قطع كريسبي فريش - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'زنجر حار فريش', en: 'Hot zinger fresh', price: 145, desc: 'موتزريلا - قطع زنجر حار - خضار - كاتشب - كابوتشي - مايونيز' },
        { name: 'ميكس كريسبي على زنجر فريش', en: 'Fresh crispy & zinger fresh', price: 140, desc: 'موتزريلا - زنجر حار - كريسبي فريش - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'كريسبي بيج تيستي', en: 'Big tasty crispy', price: 140, desc: 'موتزريلا - قطع كريسبي - صوص البيج تيستي - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'كريسبي كونو', en: 'Cone crispy', price: 140, desc: 'موتزريلا - قطع كريسبي فريش - كونو موتزريلا - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'سوبر كرانشي صوص شيدر', en: 'Super Crunchy Cheddar', price: 150, desc: 'موتزريلا - قطع كريسبي فريش - خضار - صوص شيدر - كابوتشي - كاتشب - مايونيز' },
        { name: 'أباتشي', en: 'Apache CREPE', price: 185, isNew: true, desc: 'موتزريلا - قطع كريسبي فريش - صدور فراخ - برجر بيف - خضار - كابوتشي - صوص شيدر - صوص أمريكان تكساس' },
        { name: 'رانشيز', en: 'Ranches', price: 160, isNew: true, desc: 'موتزريلا - قطع كريسبي فريش - سلامي - كابوتشي - صوص رانش - كاتشب - مايونيز' } ] },
      { label: 'كريبات الفراخ', items: [
        { name: 'كريب عشماوي', en: 'Crepe Ashmawy', price: 145, desc: 'موتزريلا - كريسبي فريش - صدور فراخ - بطاطس - كونو موتزريلا - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'كريب ولعها حار', en: 'Crepe wala3ha', price: 155, desc: 'موتزريلا - زنجر حار - شاورما فراخ - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'ميكس فراخ', en: 'Mix Chicken', price: 130, desc: 'موتزريلا - كريسبي فريش - شاورما فراخ - كاتشب - خضار - كابوتشي - مايونيز' },
        { name: 'ميكس فاهيتا', en: 'Fahita Mix', price: 130, desc: 'موتزريلا - فاهيتا فراخ - هوت دوج - باربيكيو - كاتشب - خضار - كابوتشي - مايونيز' },
        { name: 'ميكس جبن وفراخ', en: 'Mix cheese and chicken', price: 145, desc: 'موتزريلا - قطع كريسبي فريش - صوص شيدر - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'شاورما فراخ جريل', en: 'Chicken Shawarma', price: 135, desc: 'موتزريلا - شاورما فراخ - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'فاهيتا فراخ', en: 'Chicken fahita', price: 135, desc: 'موتزريلا - فاهيتا فراخ - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'ميكس لحوم', en: 'Meat Mix', price: 155, desc: 'موتزريلا - هوت دوج - سجق - برجر بيف - خضار - كابوتشي - كاتشب - مايونيز' } ] },
      { label: 'جبنة كريبات خفيفة', items: [
        { name: 'ميكس جبن', en: 'Mix cheese', price: 120, desc: 'موتزريلا - رومي - كيري - صوص شيدر - زيتون - كاتشب - مايونيز' },
        { name: 'بطاطس موتزريلا', en: 'Mozzarella fries', price: 90, desc: 'موتزريلا - بطاطس - خضار - كاتشب - كابوتشي - مايونيز' },
        { name: 'جبن بطاطس', en: 'Fries cheese', price: 105, desc: 'موتزريلا - صوص شدر - بطاطس - كاتشب - كابوتشي - مايونيز' } ] },
      { label: 'وجبات عشماوي', items: [
        { name: 'وجبة 4 قطع', en: 'Meal 4 pieces', price: 150, desc: 'وجبة فراخ 4 قطع' },
        { name: 'وجبة 6 قطع', en: 'Meal 6 pieces', price: 230, desc: 'وجبة فراخ 6 قطع' },
        { name: 'وجبة 8 قطع', en: 'Meal 8 pieces', price: 300, desc: 'وجبة فراخ 8 قطع' } ] },
      { label: 'ساندوتش', items: [
        { name: 'ساندوتش هامر', en: 'Hammer sandwich', sizes: [{k:'S',v:145},{k:'D',v:200},{k:'T',v:330}], desc: 'قطع الدجاج المقرمش بخلطة عشماوي السرية - جبن شيدر - شرائح بيف مدخن - كابوتشي' },
        { name: 'ساندوتش بيف برجر', en: 'Beef burger sandwich', sizes: [{k:'S',v:150},{k:'D',v:200},{k:'T',v:370}], desc: 'بيف برجر - شرائح بيف مدخن - كابوتشي - صوص تكساس برجر - صوص شيدر' },
        { name: 'ساندوتش أربي جي', en: 'RPG sandwich', sizes: [{k:'D',v:220}], desc: 'قطع الدجاج المقرمش بخلطة عشماوي السرية - بيف برجر - شرائح بيف مدخن - كابوتشي - صوص شيدر - صوص تكساس برجر' } ] },
      { label: 'بيتزا كريب', items: [
        { name: 'بيتزا كريب ميكس فراخ', en: 'Pizza Crepe Mix Chicken', price: 370 },
        { name: 'بيتزا كريب كريسبي', en: 'Crispy Crepe Pizza', price: 360 } ] },
      { label: 'مقبلات', items: [
        { name: 'باكت بطاطس', en: '', price: 25 },
        { name: 'باكت كريسبي صوص شيدر', en: '', price: 100 },
        { name: 'باكت كريسبي صوص بيج تستي', en: '', price: 100 },
        { name: 'باكت كريسبي صوص رانش', en: '', price: 100 } ] },
      { label: 'إضافات', items: [
        { name: 'كونو', en: 'Kono', price: 20 },
        { name: 'بيج تستي', en: 'Big Tasty', price: 20 },
        { name: 'بطاطس', en: 'Potatoes', price: 15 },
        { name: 'صوص رانش', en: 'Ranch sauce', price: 20 },
        { name: 'صوص شيدر', en: 'Cheddar sauce', price: 20 },
        { name: 'بيف مدخن', en: 'Smoked beef', price: 15 },
        { name: 'برجر بيف', en: 'Beef burger', price: 50 },
        { name: 'هوت دوج', en: 'Hot dog', price: 20 },
        { name: 'جبنة كيري', en: 'Kiri cheese', price: 15 },
        { name: 'جبنة رومي', en: 'Roman cheese', price: 15 } ] },
      { label: 'المشروبات', items: [
        { name: 'كولا', en: 'Cola', price: 25 },
        { name: 'مياه', en: 'Water', price: 10 } ] }
    ];
    const cur = this.state.cat;
    const change = (key, item, by) => this.setState((st) => {
      const cart = { ...st.cart };
      const qty = (cart[key] ? cart[key].qty : 0) + by;
      if (qty > 0) cart[key] = { ...item, qty }; else delete cart[key];
      return { cart };
    });
    const addItem = (title, price) => () => change(title, { title, price }, 1);
    const lines = Object.entries(this.state.cart).map(([key, l]) => ({
      title: l.title, qty: l.qty, sum: l.qty * l.price,
      inc: () => change(key, l, 1), dec: () => change(key, l, -1)
    }));
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.reduce((n, l) => n + l.sum, 0);
    const { dName, dPhone, dAddr, dNote } = this.state;
    const ready = count > 0 && !!(dName.trim() && dPhone.trim() && dAddr.trim());
    const message = ['طلب ديليفري - عشماوي كريب', ...lines.map((l) => l.qty + ' × ' + l.title + ' = ' + l.sum + ' جنيه'), 'الإجمالي (بدون التوصيل): ' + total + ' جنيه', 'سعر التوصيل: حسب المنطقة', 'الاسم: ' + dName, 'الموبايل: ' + dPhone, 'العنوان: ' + dAddr, dNote ? 'ملاحظات: ' + dNote : ''].filter(Boolean).join('\n');
    return {
      tabs: cats.map((c, i) => ({
        label: c.label,
        pick: () => this.setState({ cat: i }),
        style: i === cur
          ? 'background:#961A33;color:#F4EEE2;border:2px solid #961A33;padding:10px 20px;border-radius:999px;font-size:17px;font-weight:600;cursor:pointer;min-height:44px'
          : 'background:#FFFFFF;color:#2B1418;border:2px solid #C9BFA6;padding:10px 20px;border-radius:999px;font-size:17px;font-weight:600;cursor:pointer;min-height:44px'
      })),
      items: cats[cur].items.map((x) => ({ ...x, priceText: x.price + ' جنيه', hasSizes: !!x.sizes, noSizes: !x.sizes,
        add: addItem(x.name, x.price),
        sizes: (x.sizes || []).map((z) => ({ ...z, label: 'أضف ' + x.name + ' حجم ' + z.k, add: addItem(x.name + ' (' + z.k + ')', z.v) })) })),
      lines, count, total, ready, notReady: !ready, empty: count === 0, hasCart: count > 0,
      waLink: 'https://wa.me/201002767992?text=' + encodeURIComponent(message),
      dName, dPhone, dAddr, dNote,
      setName: (e) => this.setState({ dName: e.target.value }),
      setPhone: (e) => this.setState({ dPhone: e.target.value }),
      setAddr: (e) => this.setState({ dAddr: e.target.value }),
      setNote: (e) => this.setState({ dNote: e.target.value }),
      sent: this.state.sent,
      notSent: !this.state.sent,
      dateText: this.state.dateText || 'اختار التاريخ',
      openCal: (e) => { try { e.target.showPicker(); } catch (err) {} },
      noTyping: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); try { e.target.showPicker(); } catch (err) {} } else if (e.key !== 'Tab') e.preventDefault(); },
      pickDate: (e) => { const v = e.target.value; if (v) { const [y, m, d] = v.split('-'); this.setState({ dateText: d + '/' + m + '/' + y }); } },
      send: () => this.setState({ sent: true })
    };
  }
}

const app = new Component({});
app.values = app.renderVals();

function lookup(scope, path) {
  return path.trim().split('.').reduce((o, k) => (o == null ? o : o[k]), Object.assign({}, app.values, scope));
}
function fill(text, scope) {
  return text.replace(/\{\{(.*?)\}\}/g, (m, p) => { const v = lookup(scope, p); return v == null ? '' : v; });
}
function build(node, parent, scope, updaters) {
  if (node.nodeType === 3) {
    const t = document.createTextNode(node.textContent);
    parent.appendChild(t);
    if (node.textContent.includes('{{')) {
      const u = () => { t.textContent = fill(node.textContent, scope); };
      updaters.push(u); u();
    }
    return;
  }
  if (node.nodeType !== 1) return;
  const tag = node.localName;
  if (tag === 'sc-if' || tag === 'sc-for') {
    const box = document.createElement('div');
    box.style.display = 'contents';
    parent.appendChild(box);
    let u;
    if (tag === 'sc-if') {
      node.childNodes.forEach((c) => build(c, box, scope, updaters));
      u = () => { box.style.display = lookup(scope, node.getAttribute('value').slice(2, -2)) ? 'contents' : 'none'; };
    } else {
      u = () => {
        box.textContent = '';
        const list = lookup(scope, node.getAttribute('list').slice(2, -2)) || [];
        list.forEach((item) => {
          const inner = Object.assign({}, scope, { [node.getAttribute('as')]: item });
          node.childNodes.forEach((c) => build(c, box, inner, []));
        });
      };
    }
    updaters.push(u); u();
    return;
  }
  const el = node.cloneNode(false);
  Array.from(node.attributes).forEach((a) => {
    if (!a.value.includes('{{')) return;
    const path = a.value.slice(2, -2);
    if (a.name.startsWith('on')) {
      el.removeAttribute(a.name);
      let type = a.name.slice(2);
      if (type === 'change') type = el.type === 'date' ? 'change' : 'input';
      el.addEventListener(type, (e) => lookup(scope, path)(e));
    } else {
      const u = () => {
        const v = fill(a.value, scope);
        if (a.name === 'value') { if (el.value !== v) el.value = v; }
        else el.setAttribute(a.name, v);
      };
      updaters.push(u); u();
    }
  });
  parent.appendChild(el);
  node.childNodes.forEach((c) => build(c, el, scope, updaters));
}

const root = document.getElementById('app');
document.getElementById('page').content.childNodes.forEach((c) => build(c, root, {}, app.updaters));
