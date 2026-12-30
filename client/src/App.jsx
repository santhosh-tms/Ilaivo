import React,{useEffect,useMemo,useState} from 'react';
import {Routes,Route,Link,useNavigate,useLocation,useParams,Navigate} from 'react-router-dom';
import {ShoppingBag,ArrowUpRight,MapPin,Clock,Phone,Plus,Minus,ArrowLeft,ChefHat,PackageCheck,Search,CheckCircle2,Utensils,Flame} from 'lucide-react';
import menus from './menus.js';


const AREAS=[['Nagal Nagar',20,20],['RM Colony',25,25],['Bharathiar Salai',25,25],['Palani Road',30,30],['Kodai Road',30,30],['Begambur',35,35],['Trichy Road',35,35],['Bye Pass Road',40,40]];
const CATEGORIES=['All','Dosa','Sweets','Curries','Biryani','Coffee','Seafood','Chutneys','Snacks'];
const KITCHEN_DATA=[
 ['Thalappakatti Dindigul Biryani','Dindigul Biryani','Nagal Nagar',30,'1589301760014-d929f3979dbc'],
 ['Meenakshi Mess','Chettinad Meals','RM Colony',35,'1603894584373-5ac82b2ae398'],
 ['Kodai Mess','Kari Dosa and Parotta','Bharathiar Salai',25,'1668236543090-82eba5ee5976'],
 ['Nagal Nagar Tiffin Centre','Tiffin','Nagal Nagar',20,'1630383249896-424e482df921'],
 ['Kodai Road Grills','Charcoal Grills','Kodai Road',40,'1555939594-58d7cb561ad1'],
 ['Sree Annapoorna','Vegetarian Tiffin','Palani Road',25,'1589301760014-d929f3979dbc'],
 ['Amma Kitchen','Home-style Thali','Bharathiar Salai',35,'1546833999-b9f581a1996d'],
 ['Begambur Fish House','Seafood','Begambur',35,'1510130387422-82bed34b37e9'],
 ['Trichy Road Arabic Shack','Shawarma and Grills','Trichy Road',30,'1529006557810-274b9b2fc783'],
 ['RM Colony Punjabi Dhaba','North Indian','RM Colony',40,'1603894584373-5ac82b2ae398'],
 ['Mettupatti Chettinad Palace','Chettinad Non-Veg','Mettupatti',35,'1567188040759-fb8a883dc6d8'],
 ['Bye Pass Wok','Indo-Chinese','Bye Pass Road',30,'1512058564366-18510be2db19'],
 ['Sidharthanagar Sweets Corner','Sweets and Snacks','Sidharthanagar',20,'1589301760014-d929f3979dbc'],
 ['Dindigul Cafe House','Coffee and Short Eats','Anna Bus Stand',20,'1509042239860-f550ce710b93'],
 ['Gandhi Road Parotta Stall','Parotta and Salna','Gandhi Road',25,'1668236543090-82eba5ee5976'],
 ['Chettinaickenpatti Farm Kitchen','Country Chicken','Chettinaickenpatti',40,'1562967914-608f82629710'],
 ['Anna Bus Stand Briyani','Briyani Varieties','Anna Bus Stand',30,'1589301760014-d929f3979dbc'],
 ['Sree Krishna Pure Veg','Pure Vegetarian','Subramaniapuram',30,'1546833999-b9f581a1996d'],
 ['Kodaikanal Road Cafe','Cafe and Bakes','Kodaikanal Road',30,'1509042239860-f550ce710b93'],
 ['Nagal Nagar Mutton Kaaram','Mutton Specials','Nagal Nagar',null,'1562967914-608f82629710']
];
const FOOD_PHOTOS=['photo-1589301760014-d929f3979dbc','photo-1603894584373-5ac82b2ae398','photo-1668236543090-82eba5ee5976','photo-1630383249896-424e482df921','photo-1555939594-58d7cb561ad1','photo-1546833999-b9f581a1996d','photo-1510130387422-82bed34b37e9','photo-1529006557810-274b9b2fc783','photo-1567188040759-fb8a883dc6d8','photo-1512058564366-18510be2db19'];
const INITIAL=KITCHEN_DATA.map(([name,description,area,minutes,photo],i)=>({id:'kitchen-'+(i+1),name,area,description,hours:'07:30 – 22:30',minutes,photo:`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=1000&q=85`,dishes:menus[i].map(([dishName,category,price,details],j)=>({id:`k${i+1}-d${j+1}`,name:dishName,category,price,description:details,available:true,image:`https://images.unsplash.com/${FOOD_PHOTOS[(i+j)%FOOD_PHOTOS.length]}?auto=format&fit=crop&w=180&q=75`}))}));
function readCart(){try{return JSON.parse(localStorage.getItem('ilaivo-cart')||'[]')}catch{return []}}
function App(){const [kitchens,setKitchens]=useState(INITIAL),[cart,setCart]=useState(readCart),[category,setCategory]=useState('All'),[query,setQuery]=useState('');const [loading,setLoading]=useState(false);const [account,setAccount]=useState(()=>{try{return JSON.parse(localStorage.getItem('ilaivo-user')||'null')}catch{return null}});const loc=useLocation();const navigate=useNavigate();
 useEffect(()=>{localStorage.setItem('ilaivo-cart',JSON.stringify(cart))},[cart]);
 useEffect(()=>{const token=localStorage.getItem('ilaivo-token');if(!token)return;fetch('/api/auth/me',{headers:{Authorization:`Bearer ${token}`}}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(d.ok)setAccount(d.data)}).catch(()=>{localStorage.removeItem('ilaivo-token');localStorage.removeItem('ilaivo-user');setAccount(null)})},[]);
 const onAuthenticated=(data)=>{localStorage.setItem('ilaivo-token',data.token);const user={name:data.name,email:data.email,mobile:data.mobile||''};localStorage.setItem('ilaivo-user',JSON.stringify(user));setAccount(user);const pending=sessionStorage.getItem('ilaivo-pending-add');if(pending){try{const {dish,kitchen}=JSON.parse(pending);setCart(old=>{const found=old.find(x=>x.id===dish.id);if(old.length&&old[0].kitchenId!==kitchen.id)return [{...dish,qty:1,kitchenId:kitchen.id,kitchenName:kitchen.name}];return found?old.map(x=>x.id===dish.id?{...x,qty:x.qty+1}:x):[...old,{...dish,qty:1,kitchenId:kitchen.id,kitchenName:kitchen.name}]})}catch{}sessionStorage.removeItem('ilaivo-pending-add')}navigate(loc.state?.from||'/account',{replace:true})};
 const logout=()=>{localStorage.removeItem('ilaivo-token');localStorage.removeItem('ilaivo-user');localStorage.removeItem('ilaivo-cart');sessionStorage.removeItem('ilaivo-pending-add');setCart([]);setAccount(null);navigate('/')};
 // Kitchen catalogue and its 10 unique dishes per kitchen are bundled locally.
 const count=cart.reduce((n,x)=>n+x.qty,0),subtotal=cart.reduce((n,x)=>n+x.price*x.qty,0);
 const add=(dish,kitchen)=>{if(!localStorage.getItem('ilaivo-token')){sessionStorage.setItem('ilaivo-pending-add',JSON.stringify({dish,kitchen}));navigate('/login',{state:{from:loc.pathname}});return}setCart(old=>{const found=old.find(x=>x.id===dish.id);if(old.length&&old[0].kitchenId!==kitchen.id){if(!confirm('Ilaivo accepts one kitchen per order. Clear your current bag and add this dish from '+kitchen.name+'?'))return old;return [{...dish,qty:1,kitchenId:kitchen.id,kitchenName:kitchen.name}]}return found?old.map(x=>x.id===dish.id?{...x,qty:x.qty+1}:x):[...old,{...dish,qty:1,kitchenId:kitchen.id,kitchenName:kitchen.name}]})};
 const change=(id,delta)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));
 const clear=()=>setCart([]);
 return <><header className="top"><Link to="/" className="brand">ilaivo<span>.</span></Link><nav><a href="/#kitchens">Kitchens</a><a href="/#cuisines">Cuisines</a><a href="/#reviews">Reviews</a><Link to="/track">Track order</Link><Link to="/my-orders">My Orders</Link></nav>{account?<div className="account-nav"><Link to="/account">Hi, {account.name.split(' ')[0]}</Link><button type="button" onClick={logout}>Logout</button></div>:<div className="auth-nav"><Link to="/login">Log in</Link><Link className="signup-nav" to="/signup">Sign up</Link></div>}<button className="bag" onClick={()=>navigate('/bag')}><ShoppingBag size={17}/> Bag <b>{count}</b></button></header>
 <Routes><Route path="/login" element={<AuthPage mode="login" onAuthenticated={onAuthenticated}/>}/><Route path="/signup" element={<AuthPage mode="signup" onAuthenticated={onAuthenticated}/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/reset-password" element={<ResetPassword/>}/><Route path="/account" element={<AccountPage account={account} setAccount={setAccount} logout={logout}/>}/><Route
  path="/my-orders"
  element={
    <RequireAuth account={account}>
      <MyOrdersPage />
    </RequireAuth>
  }
/><Route path="/" element={<Home account={account} kitchens={kitchens} category={category} setCategory={setCategory} query={query} setQuery={setQuery} add={add} count={count}/>}/><Route path="/kitchen/:id" element={<KitchenMenu kitchens={kitchens} add={add}/>}/><Route path="/bag" element={<RequireAuth account={account}><Bag cart={cart} change={change} subtotal={subtotal} clear={clear} navigate={navigate}/></RequireAuth>}/><Route path="/checkout" element={<RequireAuth account={account}><Checkout cart={cart} subtotal={subtotal} clear={clear}/></RequireAuth>}/><Route path="/track" element={<Track/>}/><Route path="/kitchen" element={<KitchenAdmin kitchens={kitchens} setKitchens={setKitchens}/>}/><Route path="*" element={<Home account={account} kitchens={kitchens} category={category} setCategory={setCategory} query={query} setQuery={setQuery} add={add} count={count}/>}/></Routes>
 <Footer/>
 </>}
function RequireAuth({account,children}){const loc=useLocation();if(!account||!localStorage.getItem('ilaivo-token'))return <Navigate to="/login" replace state={{from:loc.pathname+loc.search}}/>;return children}

function ForgotPassword(){const [email,setEmail]=useState(''),[message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);async function submit(e){e.preventDefault();setBusy(true);setError('');setMessage('');try{const r=await fetch('/api/auth/password-reset/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Could not request reset');setMessage(d.data?.message||'If the account exists, reset instructions will be sent.')}catch(e){setError(e.message)}finally{setBusy(false)}}return <main className="auth-page"><section className="auth-card"><div className="eyebrow">ACCOUNT RECOVERY</div><h1>Forgot password<span>.</span></h1><p>Enter your customer account email. If the account exists, reset instructions will be sent.</p><form onSubmit={submit}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label>{error&&<p className="auth-error" role="alert">{error}</p>}{message&&<p className="success" role="status">{message}</p>}<button className="primary full" disabled={busy}>{busy?'Sending…':'Send reset link'}</button></form><Link className="auth-back" to="/login">Back to login</Link></section></main>}
function ResetPassword(){const token=new URLSearchParams(window.location.search).get('token')||'';const [password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);async function submit(e){e.preventDefault();setError('');setMessage('');if(password!==confirm){setError('Passwords do not match.');return}setBusy(true);try{const r=await fetch('/api/auth/password-reset/complete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,password})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Could not reset password');setMessage('Password updated. You can now log in.')}catch(e){setError(e.message)}finally{setBusy(false)}}return <main className="auth-page"><section className="auth-card"><div className="eyebrow">ACCOUNT RECOVERY</div><h1>Reset password<span>.</span></h1>{!token?<p className="auth-error">This reset link is missing or invalid. Request a new link.</p>:<form onSubmit={submit}><label>New password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength="10" maxLength="128" required autoComplete="new-password"/></label><label>Confirm password<input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} minLength="10" maxLength="128" required autoComplete="new-password"/></label>{error&&<p className="auth-error" role="alert">{error}</p>}{message&&<p className="success" role="status">{message}</p>}<button className="primary full" disabled={busy}>{busy?'Updating…':'Update password'}</button></form>}<Link className="auth-back" to="/login">Back to login</Link></section></main>}

function MyOrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    let active = true;

    const token = localStorage.getItem('ilaivo-token');

    if (!token) {
      navigate('/login', {
        replace: true,
        state: { from: '/my-orders' }
      });
      return () => {
        active = false;
      };
    }

    async function fetchOrders() {
      try {
        const response = await fetch('/api/orders/mine', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const result = await response.json();

        if (response.status === 401) {
          localStorage.removeItem('ilaivo-token');
          localStorage.removeItem('ilaivo-user');

          if (active) {
            navigate('/login', {
              replace: true,
              state: { from: '/my-orders' }
            });
          }
          return;
        }

        if (!response.ok || !result.ok) {
          throw new Error(
            result.error?.message || 'Unable to load your orders.'
          );
        }

        if (active) {
          setOrders(Array.isArray(result.data) ? result.data : []);
          setError('');
          setLastUpdated(new Date());
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Could not connect to the server.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchOrders();

    const timer = setInterval(fetchOrders, 15000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [navigate, refreshKey]);

  const progressSteps = [
    'Received',
    'Accepted',
    'Preparing',
    'Ready for pickup',
    'Out for delivery',
    'Delivered'
  ];

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  const formatMoney = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  return (
    <main className="my-orders-page">
      <div className="my-orders-heading">
        <div>
          <span className="eyebrow">YOUR ILAIVO ACCOUNT</span>
          <h1>My Orders<span>.</span></h1>
          <p>Every order, every update, all in one place.</p>
        </div>

        <button
          type="button"
          className="my-orders-refresh"
          onClick={() => {
            setLoading(true);
            setRefreshKey(value => value + 1);
          }}
        >
          ↻ Refresh
        </button>
      </div>

      <div className="my-orders-summary">
        <div>
          <span>Total orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div>
          <span>In progress</span>
          <strong>
            {orders.filter(o =>
              !['Delivered', 'Cancelled'].includes(o.status)
            ).length}
          </strong>
        </div>
        <div>
          <span>Delivered</span>
          <strong>
            {orders.filter(o => o.status === 'Delivered').length}
          </strong>
        </div>
      </div>

      {lastUpdated && (
        <p className="orders-last-updated">
          Last updated: {lastUpdated.toLocaleTimeString('en-IN')}
          {' · Automatically refreshes every 15 seconds'}
        </p>
      )}

      {loading && (
        <div className="my-orders-message">
          Loading your orders...
        </div>
      )}

      {error && (
        <div className="my-orders-error" role="alert">
          {error}
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setRefreshKey(value => value + 1);
            }}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="my-orders-empty">
          <div className="my-orders-empty-icon">🛍️</div>
          <h2>No orders yet</h2>
          <p>
            Your orders will appear here after you place your first order.
          </p>
          <Link to="/#kitchens" className="primary">
            Explore kitchens
          </Link>
        </div>
      )}

      {!loading && !error && (
        <div className="my-orders-list">
          {orders.map(order => {
            const currentStep = progressSteps.indexOf(order.status);
            const cancelled = order.status === 'Cancelled';

            return (
              <article className="my-order-card" key={order.code}>
                <div className="my-order-top">
                  <div>
                    <span className="order-label">ORDER NUMBER</span>
                    <h2>#{order.code}</h2>
                    <p>{formatDate(order.createdAt)}</p>
                  </div>

                  <span className={`my-order-status ${
                    order.status === 'Delivered'
                      ? 'delivered'
                      : cancelled
                        ? 'cancelled'
                        : 'active'
                  }`}>
                    {order.status}
                  </span>
                </div>

                <div className="my-order-items">
                  <h3>Ordered items</h3>

                  {(order.items || []).map((item, index) => (
                    <div
                      className="my-order-item"
                      key={`${item.name}-${index}`}
                    >
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <strong>
                        {formatMoney(
                          Number(item.price) * Number(item.qty)
                        )}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="my-order-total">
                  <span>Total amount</span>
                  <strong>{formatMoney(order.total)}</strong>
                </div>

                <div className="my-order-tracking">
                  <h3>Order progress</h3>

                  {cancelled ? (
                    <p className="cancelled-message">
                      This order has been cancelled.
                    </p>
                  ) : (
                    <div className="my-order-progress">
                      {progressSteps.map((step, index) => (
                        <div
                          key={step}
                          className={`my-order-step ${
                            currentStep >= index ? 'completed' : ''
                          }`}
                        >
                          <span className="my-order-dot">
                            {currentStep >= index ? '✓' : index + 1}
                          </span>
                          <span className="my-order-step-label">
                            {step}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {order.area && (
                  <div className="my-order-location">
                    📍 Delivery area: {order.area}
                  </div>
                )}

                <div className="my-order-footer">
                  <span>Need to check delivery?</span>
                  <Link to="/track">Track order ↗</Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

function AccountPage({account,setAccount,logout}){
 const [profile,setProfile]=useState({name:account?.name||'',email:account?.email||'',mobile:account?.mobile||''});const [orders,setOrders]=useState([]);const [message,setMessage]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(true);const token=localStorage.getItem('ilaivo-token');
 useEffect(()=>{if(!token){setBusy(false);return}Promise.all([fetch('/api/auth/me',{headers:{Authorization:`Bearer ${token}`}}),fetch('/api/orders/mine',{headers:{Authorization:`Bearer ${token}`}})]).then(async([a,b])=>{const ad=await a.json(),bd=await b.json();if(!a.ok)throw Error(ad.error?.message||'Please log in again');setProfile(ad.data);setAccount(ad.data);if(b.ok)setOrders(bd.data||[])}).catch(e=>setError(e.message)).finally(()=>setBusy(false))},[]);
 async function save(e){e.preventDefault();setError('');setMessage('');try{const r=await fetch('/api/auth/profile',{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({name:profile.name,mobile:profile.mobile})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Could not save profile');setProfile(d.data);setAccount(d.data);localStorage.setItem('ilaivo-user',JSON.stringify(d.data));if(d.data.token)localStorage.setItem('ilaivo-token',d.data.token);setMessage('Your profile has been updated.')}catch(e){setError(e.message)}}
 if(!account)return <main className="auth-page"><section className="auth-card"><div className="eyebrow">YOUR ILAIVO ACCOUNT</div><h1>Sign in first<span>.</span></h1><p>Log in to view your profile and order history.</p><Link className="primary full" to="/login">Go to login</Link><div className="auth-switch">New to Ilaivo? <Link to="/signup">Create an account</Link></div></section></main>;
 return <main className="account-page"><div className="eyebrow">YOUR ILAIVO ACCOUNT</div><h1>My account<span>.</span></h1><div className="account-layout"><section className="account-panel"><h2>Profile details</h2>{busy?<p>Loading your profile…</p>:<form className="profile-form" onSubmit={save}><label>Full name<input value={profile.name} onChange={e=>setProfile({...profile,name:e.target.value})} minLength="2" maxLength="70" required/></label><label>Email address<input value={profile.email} disabled/></label><label>Mobile number<input value={profile.mobile} onChange={e=>setProfile({...profile,mobile:e.target.value.replace(/\D/g,'').slice(0,10)})} pattern="[0-9]{10}" required/></label>{error&&<p className="auth-error">{error}</p>}{message&&<p className="profile-success">{message}</p>}<button className="primary" type="submit">Save profile</button></form>}</section><section className="account-panel"><h2>Recent orders</h2>{busy?<p>Loading orders…</p>:orders.length?<div className="account-orders">{orders.map(o=><article className="account-order" key={o.code}><div><b>Order {o.code}</b><small>{new Date(o.createdAt).toLocaleDateString()} · {o.area||'Delivery'}</small><small>{(o.items||[]).map(i=>`${i.name} × ${i.qty}`).join(', ')}</small></div><div><strong>₹{o.total}</strong><span>{o.status}</span></div></article>)}</div>:<p className="muted">No orders found for this account yet.</p>}<div className="account-order-actions">
  <Link className="account-order-link" to="/my-orders">
    View all orders <ArrowUpRight size={15}/>
  </Link>

  <Link className="account-order-link" to="/track">
    Track an order <ArrowUpRight size={15}/>
  </Link>
</div></section></div><button className="account-logout" onClick={logout}>Log out</button></main>
}

function AuthPage({mode,onAuthenticated}){const signup=mode==='signup';const authLocation=useLocation();const authNavigate=useNavigate();const [form,setForm]=useState({name:'',email:'',mobile:'',password:''});const [error,setError]=useState(''),[busy,setBusy]=useState(false);const update=e=>setForm({...form,[e.target.name]:e.target.value});async function submit(e){e.preventDefault();setError('');setBusy(true);try{const r=await fetch(`/api/auth/${signup?'register':'login'}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Authentication failed');if(signup){authNavigate('/login?registered=1',{replace:true,state:authLocation.state});return}onAuthenticated(d.data)}catch(err){setError(err.message)}finally{setBusy(false)}}return <main className="auth-page"><section className="auth-card"><div className="eyebrow">WELCOME TO ILAIVO</div><h1>{signup?'Create your account':'Welcome back'}<span>.</span></h1><p>{signup?'Join Ilaivo and discover fresh food from nearby kitchens.':'Log in to continue your food journey.'}</p><form onSubmit={submit}>{signup&&<label>Full name<input name="name" value={form.name} onChange={update} minLength="2" maxLength="70" autoComplete="name" required placeholder="Your full name"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required placeholder="you@example.com"/></label>{signup&&<label>Mobile number<input name="mobile" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value.replace(/\D/g,'').slice(0,10)})} inputMode="numeric" pattern="[0-9]{10}" autoComplete="tel" required placeholder="10-digit mobile number"/></label>}<label>Password<input type="password" name="password" value={form.password} onChange={update} minLength="10" maxLength="128" autoComplete={signup?'new-password':'current-password'} required placeholder={signup?'At least 10 characters':'Enter your password'}/></label>{error&&<p className="auth-error" role="alert">{error}</p>}{!signup&&<Link className="auth-back" to="/forgot-password">Forgot password?</Link>}<button className="primary full" disabled={busy}>{busy?'Please wait…':signup?'Create account':'Log in'}</button></form><div className="auth-switch">{signup?'Already have an account?':'New to Ilaivo?'} <Link to={signup?'/login':'/signup'}>{signup?'Log in':'Create an account'}</Link></div><Link className="auth-back" to="/">← Back to kitchens</Link></section></main>}

function Home({account,kitchens,category,setCategory,query,setQuery,add,count}){const reviewNavigate=useNavigate();const [reviewIndex,setReviewIndex]=useState(0),[reviews,setReviews]=useState([]),[reviewStats,setReviewStats]=useState({count:0,average:0}),[reviewForm,setReviewForm]=useState({name:'',mobile:'',area:'',rating:5,comment:''}),[reviewMessage,setReviewMessage]=useState('');const filtered=kitchens.filter(k=>`${k.name} ${k.area}`.toLowerCase().includes(query.toLowerCase()));const loadReviews=()=>fetch('/api/reviews').then(r=>r.json()).then(d=>{if(d.ok){setReviews(d.data.reviews);setReviewStats({count:d.data.count,average:d.data.average});setReviewIndex(0)}}).catch(()=>{});useEffect(()=>{loadReviews()},[]);useEffect(()=>{if(account)setReviewForm(f=>({...f,name:account.name||'',mobile:account.mobile||''}))},[account?.name,account?.mobile]);useEffect(()=>{if(reviews.length<2)return;const timer=setInterval(()=>setReviewIndex(i=>(i+1)%reviews.length),5000);return ()=>clearInterval(timer)},[reviews.length]);async function submitReview(e){e.preventDefault();setReviewMessage('');const token=localStorage.getItem('ilaivo-token');if(!token){reviewNavigate('/login',{state:{from:'/#reviews'}});return}try{const r=await fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify(reviewForm)});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Could not submit review');setReviewMessage('Thank you! Your review has been added.');setReviewForm({name:'',mobile:'',area:'',rating:5,comment:''});await loadReviews()}catch(err){setReviewMessage(err.message)}}return <main><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> MADE FRESH IN DINDIGUL</div><h1>Good food.<br/><em>Good mood.</em></h1><p>Twenty kitchens across Dindigul, hot at your door.</p><a className="primary" href="#kitchens">Order now <ArrowUpRight size={18}/></a><div className="hero-note"><span>✳</span> Fresh from the stove, straight to you.</div></div><div className="hero-art"><div className="sun"/><div className="food-photo"><img src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900&q=85" alt="South Indian meal served on banana leaf"/></div><div className="sticker">HOT<br/> & FRESH</div><div className="art-caption">A little taste of home.</div></div></section>
 <section id="kitchens" className="section kitchens"><div className="section-head"><div><div className="eyebrow">FIND YOUR FAVOURITE</div><h2>Our kitchens<span>.</span></h2><p>Twenty kitchens across Dindigul</p></div><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search kitchens"/></div></div><div className="kitchen-grid">{filtered.map((k,i)=><Link to={`/kitchen/${k.id}`} className="kitchen-card kitchen-link-card" key={k.id}><div className={`kitchen-image image-${i%4}`}><img src={k.photo} alt={k.name} loading="lazy"/><span className="open-pill"><span/> VIEW KITCHEN</span></div><div className="kitchen-info"><div><h3>{k.name}</h3><p><MapPin size={13}/> {k.description} · {k.area}</p></div><span className="circle-arrow"><ArrowUpRight size={17}/></span></div><div className="card-foot"><span><Clock size={13}/> {k.minutes ? `ABOUT ${k.minutes} MIN` : 'DELIVERY TIME NOT SHOWN'}</span><span>{k.dishes.length} dishes available</span></div><span className="kitchen-explore">Explore kitchen menu <ArrowUpRight size={15}/></span></Link>)}</div>{filtered.length===0&&<p className="empty">No kitchens match that search.</p>}</section>
 <section className="cuisines section" id="cuisines"><div className="eyebrow">A LITTLE OF EVERYTHING</div><h2>Cuisines available<span>.</span></h2><p className="muted">Explore the flavours waiting across our Dindigul kitchens.</p><div className="cuisine-grid">{[{name:'South Indian',detail:'Dosa · Idli · Pongal',emoji:'🥞'},{name:'Chettinad',detail:'Pepper · Curry · Meals',emoji:'🍛'},{name:'Biryani',detail:'Chicken · Mutton · Dum',emoji:'🍚'},{name:'Seafood',detail:'Fish fry · Fish curry',emoji:'🐟'},{name:'Grills & Arabic',detail:'Shawarma · Tikka · Grill',emoji:'🍢'},{name:'Indo-Chinese',detail:'Fried rice · Noodles',emoji:'🥡'},{name:'Sweets & Snacks',detail:'Kesari · Sweets · Vada',emoji:'🍮'},{name:'Café & Beverages',detail:'Coffee · Bakes · Coolers',emoji:'☕'}].map(c=><article className="cuisine-card" key={c.name}><span className="cuisine-emoji">{c.emoji}</span><div><h3>{c.name}</h3><p>{c.detail}</p></div><a href="#kitchens" aria-label={'Browse '+c.name}>↗</a></article>)}</div></section>
 <section className="testimonials" id="reviews"><div className="eyebrow">REAL CUSTOMER FEEDBACK</div><h2>Good food, happy <em>hearts.</em></h2><div className="review-summary"><strong>{reviewStats.average.toFixed(1)} ★</strong><span>Average rating from {reviewStats.count} customer review{reviewStats.count===1?'':'s'}</span></div>{reviews.length?<><div className="review-stage"><button className="review-arrow" onClick={()=>setReviewIndex(i=>(i+reviews.length-1)%reviews.length)} aria-label="Previous review">‹</button><article className="review-card" key={reviewIndex}><div className="review-stars">{'★'.repeat(reviews[reviewIndex].rating)}{'☆'.repeat(5-reviews[reviewIndex].rating)}</div><blockquote>“{reviews[reviewIndex].comment}”</blockquote><b>{reviews[reviewIndex].name}</b><small>{reviews[reviewIndex].area||'ilaivo customer'}</small></article><button className="review-arrow" onClick={()=>setReviewIndex(i=>(i+1)%reviews.length)} aria-label="Next review">›</button></div><div className="review-dots">{reviews.map((r,i)=><button key={r.createdAt||i} className={i===reviewIndex?'selected':''} onClick={()=>setReviewIndex(i)} aria-label={'Show review '+(i+1)}/>)}</div><p className="review-count">{reviewIndex+1} / {reviews.length}</p></>:<p className="muted">No customer reviews yet. Be the first to share your experience.</p>}<form className="review-form" onSubmit={submitReview}><h3>Share your experience</h3>{!account&&<p className="muted">Please log in or sign up before submitting a review.</p>}<div className="review-fields"><label>Your name<input disabled={!account} value={reviewForm.name} readOnly/></label><label>Mobile number<input disabled={!account} value={reviewForm.mobile} readOnly/></label><label>Area (optional)<input maxLength="80" value={reviewForm.area} onChange={e=>setReviewForm({...reviewForm,area:e.target.value})}/></label><label>Rating<select value={reviewForm.rating} onChange={e=>setReviewForm({...reviewForm,rating:Number(e.target.value)})}>{[5,4,3,2,1].map(n=><option value={n}>{n} stars</option>)}</select></label></div><label>Your review<textarea disabled={!account} required={!!account} minLength="8" maxLength="600" value={reviewForm.comment} onChange={e=>setReviewForm({...reviewForm,comment:e.target.value})} placeholder="Tell us what you liked..."/></label><button className="primary" type="submit">Submit review <ArrowUpRight size={17}/></button>{reviewMessage&&<p className="review-message" role="status">{reviewMessage}</p>}</form></section><section className="section process"><div className="eyebrow">SIMPLE AS THAT</div><h2>Stove to<br/><em>doorstep.</em></h2><div className="steps"><div><span>01</span><h3>Pick a kitchen</h3><p>Twenty kitchens across Dindigul. Choose one and fill your bag from its ten dishes.</p></div><div><span>02</span><h3>We cook it then</h3><p>Nothing waits under a lamp. Your order goes on that kitchen’s stove when it reaches them.</p></div><div><span>03</span><h3>Follow it home</h3><p>Watch your order move from the stove to your door, and pay in cash or UPI when it lands.</p></div></div></section>
</main>}
function KitchenMenu({kitchens,add}){const {id}=useParams();const [category,setCategory]=useState('All');const kitchen=kitchens.find(k=>k.id===id);if(!kitchen)return <main className="subpage"><Link to="/" className="back"><ArrowLeft size={16}/> Back to kitchens</Link><h1>Kitchen not found<span>.</span></h1><p className="muted">This kitchen may no longer be available.</p></main>;const categories=['All',...new Set(kitchen.dishes.map(d=>d.category))];const dishes=kitchen.dishes.filter(d=>category==='All'||d.category===category);return <main className="section kitchen-menu-page"><Link to="/" className="back"><ArrowLeft size={16}/> Back to kitchens</Link><section className="menu-hero"><img src={kitchen.photo} alt={kitchen.name}/><div><div className="eyebrow">EXPLORE THIS KITCHEN</div><h1>{kitchen.name}</h1><p className="menu-description"><MapPin size={15}/> {kitchen.area} · {kitchen.description}</p><p className="menu-delivery"><Clock size={15}/> {kitchen.minutes?`Estimated delivery: about ${kitchen.minutes} minutes`:'Delivery time will be confirmed after ordering'}</p><strong>{kitchen.dishes.length} dishes available</strong></div></section><div className="section-head menu-section-head"><div><div className="eyebrow">FRESHLY PREPARED</div><h2>Available menu<span>.</span></h2><p>Choose your favourites from {kitchen.name}</p></div></div><div className="chips menu-category-chips">{categories.map(c=><button type="button" key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="menu-items-grid">{dishes.map(d=><article className="menu-item-card" key={d.id}><img src={d.image} alt={d.name} loading="lazy"/><div className="menu-item-info"><span className="eyebrow">{d.category}</span><h3>{d.name}</h3><p>{d.description}</p><div className="menu-item-bottom"><strong>₹{d.price}</strong><button className="primary" type="button" onClick={()=>add(d,kitchen)}><Plus size={16}/> Add</button></div></div></article>)}</div>{dishes.length===0&&<p className="empty">No dishes are available in this category.</p>}</main>}

function Bag({cart,change,subtotal,clear,navigate}){const [area,setArea]=useState('Nagal Nagar');const fee=AREAS.find(x=>x[0]===area)?.[2]||20;return <main className="subpage"><Link to="/" className="back"><ArrowLeft size={16}/> Back to kitchens</Link><div className="eyebrow">YOUR ORDER</div><h1>Your bag<span>.</span></h1><p className="guest-checkout-note">Your bag is linked to your signed-in Ilaivo account.</p>{!cart.length?<div className="empty-panel"><ShoppingBag size={38}/><h2>Your bag is waiting.</h2><p>Pick a kitchen and add something delicious.</p><Link className="primary" to="/#kitchens">Explore kitchens</Link></div>:<div className="bag-layout"><div className="bag-items"><div className="bag-kitchen">FROM {cart[0].kitchenName}</div>{cart.map(x=><div className="bag-line" key={x.id}><div><b>{x.name}</b><small>₹{x.price} each</small></div><div className="quantity"><button onClick={()=>change(x.id,-1)}><Minus size={14}/></button><b>{x.qty}</b><button onClick={()=>change(x.id,1)}><Plus size={14}/></button></div><strong>₹{x.qty*x.price}</strong></div>)}<button className="text-button" onClick={clear}>Clear bag</button></div><aside className="summary"><h3>Order summary</h3><label>Delivery area</label><select value={area} onChange={e=>setArea(e.target.value)}>{AREAS.map(x=><option key={x[0]}>{x[0]}</option>)}</select><div><span>Subtotal</span><b>₹{subtotal}</b></div><div><span>Delivery</span><b>{subtotal>=799?'FREE':`₹${fee}`}</b></div><div className="total"><span>Total</span><b>₹{subtotal+(subtotal>=799?0:fee)}</b></div><button className="primary full" onClick={()=>navigate('/checkout',{state:{area,fee}})}>Continue to checkout <ArrowUpRight size={17}/></button><small>Orders start at ₹149 · Free delivery over ₹799</small></aside></div>}</main>}
function Checkout({cart,subtotal,clear}){const nav=useNavigate(),loc=useLocation();const account=(()=>{try{return JSON.parse(localStorage.getItem('ilaivo-user')||'null')}catch{return null}})();const [form,setForm]=useState({name:account?.name||'',mobile:account?.mobile||'',address:'',landmark:'',payment:'Cash on delivery'});const [result,setResult]=useState(null);const [error,setError]=useState('');const [busy,setBusy]=useState(false);const fee=loc.state?.fee||20,area=loc.state?.area||'Nagal Nagar';const total=subtotal+(subtotal>=799?0:fee);const update=e=>setForm({...form,[e.target.name]:e.target.value});async function submit(e){e.preventDefault();if(!cart.length){setError('Your bag is empty.');return}setError('');setBusy(true);const payload={...form,area,items:cart,subtotal,deliveryFee:subtotal>=799?0:fee,total};try{const token=localStorage.getItem('ilaivo-token');if(!token){nav('/login',{state:{from:'/checkout'}});return}const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'We could not place your order. Please try again.');setResult(d.data);clear()}catch(err){setError(err.message||'Unable to place your order. Check your connection and try again.')}finally{setBusy(false)}}
 if(result)return <main className="subpage"><div className="success"><CheckCircle2 size={48}/><div className="eyebrow">ORDER RECEIVED</div><h1>Thank you<span>.</span></h1><p>Your order code is</p><strong className="order-code">{result.code}</strong><p>Your order is saved to your Ilaivo account. You can also track it using the order code.</p><Link className="primary" to="/track">Track your order</Link></div></main>;
 return <main className="subpage"><Link to="/bag" className="back"><ArrowLeft size={16}/> Back to bag</Link><div className="eyebrow">ALMOST THERE</div><h1>Checkout<span>.</span></h1><p className="guest-checkout-note">Your order will be placed using your Ilaivo account.</p><form className="checkout-form" onSubmit={submit}><div><label>Your name</label><input name="name" value={form.name} onChange={update} minLength="2" maxLength="70" required placeholder="Full name"/></div><div><label>Mobile number</label><input name="mobile" value={form.mobile} onChange={update} required pattern="[0-9]{10}" maxLength="10" inputMode="numeric" placeholder="10-digit mobile number"/></div><div className="wide"><label>Delivery address</label><textarea name="address" value={form.address} onChange={update} required minLength="8" maxLength="300" placeholder="House no, street, area"/></div><div><label>Landmark (optional)</label><input name="landmark" value={form.landmark} onChange={update} maxLength="100" placeholder="Nearby landmark"/></div><div><label>Area</label><input value={area} disabled/></div><div className="wide"><label>Payment method</label><select name="payment" value={form.payment} onChange={update}><option>Cash on delivery</option><option>UPI on delivery</option></select></div><div className="wide order-total"><span>Order total</span><b>₹{total}</b></div>{error&&<p className="wide auth-error" role="alert">{error}</p>}<button className="primary full wide" type="submit" disabled={busy}>{busy?'Placing order…':'Place order'} <ArrowUpRight size={17}/></button></form></main>}
function GoogleTrackingMap({order}){const mapRef=React.useRef(null);const [mapError,setMapError]=useState('');useEffect(()=>{let cancelled=false;let mapInstance;let driverMarker;let destinationMarker;let routeLines=[];async function render(){const key=import.meta.env.VITE_GOOGLE_MAPS_API_KEY;if(!key){setMapError('Google Maps is not configured yet. Add VITE_GOOGLE_MAPS_API_KEY to your .env file.');return}try{if(!window.google?.maps){await new Promise((resolve,reject)=>{const existing=document.querySelector('script[data-ilaivo-maps]');if(existing){existing.addEventListener('load',resolve,{once:true});existing.addEventListener('error',reject,{once:true});return}const script=document.createElement('script');script.dataset.ilaivoMaps='true';script.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly`;script.async=true;script.onload=resolve;script.onerror=reject;document.head.appendChild(script)})}if(cancelled||!mapRef.current)return;const {Map}=await google.maps.importLibrary('maps');const {AdvancedMarkerElement}=await google.maps.importLibrary('marker');mapInstance=new Map(mapRef.current,{center:order.trackingLocation?{lat:order.trackingLocation.lat,lng:order.trackingLocation.lng}:{lat:10.3673,lng:77.9803},zoom:13,mapId:'DEMO_MAP_ID',mapTypeControl:false,streetViewControl:false,fullscreenControl:true});if(order.trackingLocation){driverMarker=new AdvancedMarkerElement({map:mapInstance,position:{lat:order.trackingLocation.lat,lng:order.trackingLocation.lng},title:'Delivery partner'});}if(order.address&&window.google.maps.Geocoder){const geocoder=new google.maps.Geocoder();geocoder.geocode({address:`${order.address}, ${order.area||'Dindigul'}, Tamil Nadu, India`},async(results,status)=>{if(cancelled||status!=='OK'||!results?.[0])return;const destination=results[0].geometry.location;destinationMarker=new AdvancedMarkerElement({map:mapInstance,position:destination,title:'Delivery address'});if(order.trackingLocation){try{const {Route}=await google.maps.importLibrary('routes');const routeResult=await Route.computeRoutes({origin:{lat:order.trackingLocation.lat,lng:order.trackingLocation.lng},destination,travelMode:'DRIVING',fields:['path','viewport','distanceMeters','durationMillis']});if(!cancelled&&routeResult.routes?.[0]){routeLines=routeResult.routes[0].createPolylines({polylineOptions:{strokeColor:'#c66b27',strokeOpacity:.85,strokeWeight:5}});routeLines.forEach(line=>line.setMap(mapInstance));if(routeResult.routes[0].viewport)mapInstance.fitBounds(routeResult.routes[0].viewport)}}catch(e){setMapError('Map loaded, but route directions are unavailable. Check that Routes API is enabled.')}}else mapInstance.setCenter(destination)})}}catch(e){if(!cancelled)setMapError('Google Maps could not load. Check your API key, enabled APIs and billing settings.')}}render();return()=>{cancelled=true;if(driverMarker)driverMarker.map=null;if(destinationMarker)destinationMarker.map=null;routeLines.forEach(line=>line.setMap(null))}},[order?.code,order?.trackingLocation?.lat,order?.trackingLocation?.lng,order?.address,order?.area]);return <section className="tracking-map-panel"><div className="tracking-map-head"><h3>Live delivery map</h3><span>{order.trackingLocation?'Driver location updated':'Waiting for driver location'}</span></div><div className="tracking-map" ref={mapRef}/>{mapError&&<p className="map-hint">{mapError}</p>}{order.trackingLocation?.updatedAt&&<small className="map-updated">Last location update: {new Date(order.trackingLocation.updatedAt).toLocaleString()}</small>}</section>}
function Track(){const [code,setCode]=useState(''),[mobile,setMobile]=useState(''),[order,setOrder]=useState(null),[error,setError]=useState('');async function find(e){e.preventDefault();setError('');setOrder(null);try{const r=await fetch(`/api/orders/${encodeURIComponent(code.toUpperCase())}?mobile=${encodeURIComponent(mobile)}`);const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Order not found');setOrder(d.data)}catch(err){setError('We could not find that order. Check your 6-character code and mobile number.')}}useEffect(()=>{if(!order?.code)return;const timer=setInterval(async()=>{try{const r=await fetch(`/api/orders/${encodeURIComponent(order.code)}?mobile=${encodeURIComponent(mobile)}`);if(r.ok){const d=await r.json();setOrder(d.data)}}catch{}},15000);return()=>clearInterval(timer)},[order?.code,mobile]);return <main className="subpage track-page"><Link to="/" className="back"><ArrowLeft size={16}/> ilaivo</Link><div className="track-card"><div className="eyebrow">FROM OUR STOVE TO YOUR DOOR</div><h1>Track your<br/><em>order.</em></h1><p>Enter your order code and mobile number to view delivery progress.</p><form onSubmit={find}><label>Order code (6 characters)</label><input value={code} onChange={e=>setCode(e.target.value.toUpperCase().slice(0,6))} minLength="6" maxLength="6" required placeholder="e.g. A1B2C3"/><label>Mobile number on the order</label><input value={mobile} onChange={e=>setMobile(e.target.value.replace(/\D/g,'').slice(0,10))} inputMode="numeric" pattern="[0-9]{10}" required placeholder="10-digit mobile number"/><button className="primary full">Find my order <ArrowUpRight size={17}/></button></form>{error&&<p className="error">{error}</p>}{order&&<div className="order-result"><PackageCheck/><h3>Order {order.code}</h3><b>{order.status}</b><p>{order.area} · ₹{order.total}</p>{order.items?.length>0&&<small>{order.items.map(x=>`${x.name} × ${x.qty}`).join(', ')}</small>}<GoogleTrackingMap order={order}/></div>}</div></main>}
function KitchenAdmin(){const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[token,setToken]=useState(()=>localStorage.getItem('ilaivo-admin-token')||''),[orders,setOrders]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false),[trackingId,setTrackingId]=useState('');const watchRef=React.useRef(null);const headers=(t=token)=>({Authorization:`Bearer ${t}`});function stopSharing(){if(watchRef.current!==null&&navigator.geolocation)navigator.geolocation.clearWatch(watchRef.current);watchRef.current=null;setTrackingId('')}useEffect(()=>()=>{if(watchRef.current!==null&&navigator.geolocation)navigator.geolocation.clearWatch(watchRef.current)},[]);async function loadOrders(t=token){const r=await fetch('/api/kitchen/orders',{headers:headers(t)});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Admin session expired. Please sign in again.');setOrders(d.data||[])}useEffect(()=>{if(token)loadOrders(token).catch(e=>{localStorage.removeItem('ilaivo-admin-token');setToken('');setOrders([]);setError(e.message)})},[]);async function login(e){e.preventDefault();setBusy(true);setError('');try{const r=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Admin login failed');localStorage.setItem('ilaivo-admin-token',d.data.token);setToken(d.data.token);setPassword('');await loadOrders(d.data.token)}catch(e){setError(e.message)}finally{setBusy(false)}}async function status(id,nextStatus){setError('');try{const r=await fetch(`/api/kitchen/orders/${id}`,{method:'PATCH',headers:{...headers(),'Content-Type':'application/json'},body:JSON.stringify({status:nextStatus})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Could not update order');setOrders(old=>old.map(o=>o._id===id?d.data:o))}catch(e){setError(e.message)}}function logout(){stopSharing();localStorage.removeItem('ilaivo-admin-token');setToken('');setOrders([]);setPassword('');setError('')}function startSharing(id){if(!navigator.geolocation){setError('Location sharing is not supported by this browser.');return}stopSharing();setTrackingId(id);let lastSentAt=0;watchRef.current=navigator.geolocation.watchPosition(async pos=>{if(Date.now()-lastSentAt<8000)return;lastSentAt=Date.now();try{const r=await fetch(`/api/kitchen/orders/${id}/location`,{method:'PATCH',headers:{...headers(),'Content-Type':'application/json'},body:JSON.stringify({lat:pos.coords.latitude,lng:pos.coords.longitude})});if(!r.ok){const d=await r.json();setError(d.error?.message||'GPS update failed')}}catch(e){setError(e.message)}},err=>{setError('Could not access GPS: '+err.message);stopSharing()},{enableHighAccuracy:true,maximumAge:5000,timeout:15000})}return <main className="subpage"><Link to="/" className="back"><ArrowLeft size={16}/> ilaivo</Link><div className="eyebrow">SECURE ADMIN PORTAL</div><h1>Kitchen screen<span>.</span></h1>{!token?<form className="track-card admin-login" onSubmit={login}><label>Admin email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username" required placeholder="Admin email address"/><label>Admin password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" required placeholder="Admin password"/><button className="primary full" disabled={busy}>{busy?'Signing in…':'Sign in to dashboard'}</button>{error&&<p className="error" role="alert">{error}</p>}<small>Admin sessions expire after 8 hours. Sign in again to continue.</small></form>:<><div className="admin-toolbar"><span>Signed in as administrator</span><button className="text-button" onClick={logout}>Sign out</button><button className="text-button" onClick={()=>loadOrders().catch(e=>setError(e.message))}>Refresh orders</button></div>{error&&<p className="error" role="alert">{error}</p>}<p className="guest-checkout-note">Allow location access on the delivery device and share GPS while an order is out for delivery.</p><div className="admin-orders">{orders.length===0?<p>No orders yet.</p>:orders.map(o=><article className="admin-order" key={o._id}><div><b>{o.code}</b><span>{o.name} · {o.mobile}</span><small>{o.address||o.area} · ₹{o.total}</small>{(o.items||[]).map((item,i)=><small key={i}>{item.name} × {item.qty} — ₹{item.price*item.qty}</small>)}{o.trackingLocation&&<small>GPS: {o.trackingLocation.lat}, {o.trackingLocation.lng}</small>}</div><div className="admin-order-actions"><select value={o.status} onChange={e=>status(o._id,e.target.value)}>{['Received','Accepted','Preparing','Ready for pickup','Out for delivery','Delivered','Cancelled'].map(s=><option key={s}>{s}</option>)}</select>{o.status==='Out for delivery'&&(trackingId===o._id?<button type="button" className="text-button" onClick={stopSharing}>Stop GPS sharing</button>:<button type="button" className="primary gps-share" onClick={()=>startSharing(o._id)}>Share this device GPS</button>)}</div></article>)}</div></>}</main>}

function Footer(){return <footer><div className="footer-top"><div className="brand">ilaivo<span>.</span></div><p>Good food travels.<br/>Especially when it starts close to home.</p><div><b>Kitchens</b><a href="/#kitchens">Order now</a><Link to="/track">Track order</Link><Link to="/kitchen">Kitchen screen</Link></div><div><b>Find us</b><span>12 RM Colony Main Road</span><span>Dindigul 624001</span><a href="tel:+914515550142">+91 451 555 0142</a></div></div><div className="footer-bottom"><span>© 2026 ilaivo</span><span>Made fresh in Dindigul.</span></div></footer>}
export default App;
