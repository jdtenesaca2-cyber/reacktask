import React, { useState } from 'react';
import { AppstoreOutlined, HomeOutlined, BarChartOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    label: <Link to="/">Inicio</Link>,
    key: '/',
    icon: <HomeOutlined />,
  },
  {
    label: <Link to="/tasks">Tareas</Link>,
    key: '/tasks',
    icon: <AppstoreOutlined />,
  },
  {
    label: <Link to="/stats">Estadísticas</Link>,
    key: '/stats',
    icon: <BarChartOutlined />,
  },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const [current, setCurrent] = useState(location.pathname);

  const onClick: MenuProps['onClick'] = (e) => {
    setCurrent(e.key);
  };

  return <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />;
};

export default Navbar;
