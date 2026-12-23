import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/layout/Layout';
import { ThemeProvider } from './contexts/ThemeContext';

const Home = lazy(() => import('./pages/Home'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const DeleteAccount = lazy(() => import('./pages/DeleteAccount'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NotFound = lazy(() => import('./pages/NotFound'));
const JoinRoom = lazy(() => import('./pages/JoinRoom'));
// Signing in needs Firebase, some 330 kB: only the admin pages load it.
const AdminArea = lazy(() => import('./components/admin/AdminArea'));
const AdminRoute = lazy(() => import('./components/admin/AdminRoute'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const Admin = lazy(() => import('./pages/Admin'));

const LANG_PREFIXES = ['', '/fr', '/de'];

const PAGE_ROUTES = [
  { index: true, element: <Home /> },
  { path: 'privacy-policy', element: <PrivacyPolicy /> },
  { path: 'terms', element: <TermsAndConditions /> },
  { path: 'delete-account', element: <DeleteAccount /> },
  { path: 'blog', element: <Blog /> },
  { path: 'blog/:slug', element: <BlogPost /> },
  // Invite links: whoisthemost.com/j/<code> is the universal-link fallback
  // shared by the app; /fr/j and /de/j only exist for the language switcher.
  { path: 'j', element: <JoinRoom /> },
  { path: 'j/:pin', element: <JoinRoom /> },
];

function Loading() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <Suspense fallback={<Loading />}>
            <Routes>
              {/* Admin routes (no language prefix) */}
              <Route element={<AdminArea />}>
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <Admin />
                    </AdminRoute>
                  }
                />
              </Route>

              {/* Public routes with language prefixes */}
              {LANG_PREFIXES.map((prefix) => (
                <Route key={prefix} path={prefix || '/'} element={<Layout />}>
                  {PAGE_ROUTES.map((route) =>
                    route.index ? (
                      <Route key="index" index element={route.element} />
                    ) : (
                      <Route key={route.path} path={route.path} element={route.element} />
                    )
                  )}
                </Route>
              ))}
              <Route path="*" element={<Layout />}>
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
