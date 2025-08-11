import { ShoppingCartOutlined } from '@ant-design/icons'

import { Link } from 'react-router-dom'
import useCart from '../../store/useCart';

const NavBar = () => {
   const { totalItems, items } = useCart();

  console.log(items);

  return (
    <div className="flex items-center justify-between py-4 px-8 border-b-2">
      <Link to="/">
        <h1>Logo</h1>
      </Link>
      <Link to="/cart" className="flex gap-4">
        <ShoppingCartOutlined className="text-2xl" />
        <span className="bg-red-500 text-white rounded-full px-2 py-1">
          {totalItems}
        </span>
      </Link>
    </div>
  );
}

export default NavBar