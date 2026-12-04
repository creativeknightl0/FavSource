import { Routes, Route } from "react-router-dom";
import FirstPage from "./pages/old-phases/actresses/FirstPage";
import FavActressPage from "./pages/old-phases/actresses/FavActressPage";
import NewActressAdd from "./pages/old-phases/actresses/NewActressAdd";
import EditExistingActress from "./pages/old-phases/actresses/EditExistingActress";
import AllActressesPage from "./pages/old-phases/actresses/AllActressesPage";
import NewActressAddPage from "./pages/old-phases/actresses/NewActressAddPage";
import ParticularActressPage from "./pages/old-phases/actresses/ParticularActressPage";
import EditParticularActressPage from "./pages/old-phases/actresses/EditParticularActressPage";
import AllNotesPage from './pages/old-phases/notes/AllNotesPage';
import ShowSingleNotePage from './pages/old-phases/notes/ShowSingleNotePage';
import CreateNotePage from './pages/old-phases/notes/CreateNotePage';
import EditNotePage from './pages/old-phases/notes/EditNotePage';
import FavSourcePage from './pages/FavSourcePage';

function App() {

  return (
    <Routes>
      {/* v1 with fake data */}
      <Route path="/actress" element={<FirstPage />}/>
      <Route path="/actress/:id" element={<FavActressPage />} />
      <Route path="/actress/new" element={<NewActressAdd />} />
      <Route path="/actress/:id/edit" element={<EditExistingActress />} />

      {/* v2 with real data inside the mongodb and with RESTful api callings - phase 1 for the FavSource */}
      <Route path="/actresses" element={<AllActressesPage />} />
      <Route path="/actresses/new" element={<NewActressAddPage />} />
      <Route path="/actresses/:id" element={<ParticularActressPage />} />
      <Route path="/actresses/:id/edit" element={<EditParticularActressPage />} />

      {/* v3 solving notes saving issue with a CRUD - phase 2 for the FavSource */}
      <Route path="/notes" element={<AllNotesPage />} />
      <Route path="/notes/:id" element={<ShowSingleNotePage />} />
      <Route path="/notes/new" element={<CreateNotePage />} />
      <Route path="/notes/:id/edit" element={<EditNotePage />} />

      {/* v4 X, instagram, reddit, etc syncing to show the saved posts on our app - phase 3 for the FavSource */}
      <Route path="/" element={<FavSourcePage />} />
    </Routes>
  )
}

export default App
