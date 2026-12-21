import { Home } from '@/ui/pages/Home';
import { Login } from '@/ui/pages/Login';
import { NotFound } from '@/ui/pages/NotFound';
import { Root } from '@/ui/Root';
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [{ index: true, Component: Home }]
  },
  {
    // Outside Root on purpose: the login page has no app header/layout
    path: '/login',
    Component: Login
  },
  {
    path: '*',
    Component: NotFound
  }
]);
