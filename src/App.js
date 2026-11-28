// import logo from './logo.svg';
import Appbar from './Components/Appbar';
import Banner from './Components/Banner';
import './App.css';
import Menu from './Components/Menu';
import PickoftheWeek from './Components/PickoftheWeek';
import Comments from './Components/Comments';
import Cart from './Components/cart';

function App() {
  return (
    <>
      <Appbar />
      <Banner />
      <Menu />
      <PickoftheWeek />
      <Comments />
      <div className='text-center my-3 text-primary small'>copyrights 2026 </div>
      <Cart />
    </>
  );
}

export default App;