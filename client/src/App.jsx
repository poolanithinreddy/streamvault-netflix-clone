import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ErrorBoundary from './components/ui/ErrorBoundary.jsx'
import PrivateRoute from './components/ui/PrivateRoute.jsx'
import Browse from './pages/Browse.jsx'
import Detail from './pages/Detail.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Movies from './pages/Movies.jsx'
import MyList from './pages/MyList.jsx'
import Profile from './pages/Profile.jsx'
import Search from './pages/Search.jsx'
import Signup from './pages/Signup.jsx'
import TVShows from './pages/TVShows.jsx'
import Watch from './pages/Watch.jsx'
import { useAuthBootstrap } from './hooks/useAuth.js'

const page = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 }
}

function Shell({ children }) {
  return (
    <>
      <Navbar />
      <motion.main variants={page} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.25 }}>
        {children}
      </motion.main>
      <Footer />
    </>
  )
}

export default function App() {
  const location = useLocation()
  useAuthBootstrap()

  return (
    <ErrorBoundary>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<PrivateRoute />}>
            <Route path="/browse" element={<Shell><Browse /></Shell>} />
            <Route path="/movies" element={<Shell><Movies /></Shell>} />
            <Route path="/tv" element={<Shell><TVShows /></Shell>} />
            <Route path="/detail/:mediaType/:id" element={<Shell><Detail /></Shell>} />
            <Route path="/search" element={<Shell><Search /></Shell>} />
            <Route path="/my-list" element={<Shell><MyList /></Shell>} />
            <Route path="/profile" element={<Shell><Profile /></Shell>} />
            <Route path="/watch/:mediaType/:id" element={<Watch />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </ErrorBoundary>
  )
}
