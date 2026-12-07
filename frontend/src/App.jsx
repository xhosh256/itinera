import { Routes, Route, Link } from 'react-router-dom'
import About from "./pages/explore/About.jsx";
import MainPage from "./pages/MainPage.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import ExplorePage from "./pages/explore/ExplorePage.jsx";
import MyEventsPage from "./pages/events/MyEventsPage.jsx";
import CreateEventPage from "./pages/events/form/CreateEventPage.jsx";
import ManageEventPage from "./pages/events/ManageEventPage.jsx";
import CreateComponentPage from "./pages/event_components/CreateComponentPage.jsx";
import EditEventPage from "./pages/events/form/EditEventPage.jsx";
import EditComponentPage from "./pages/event_components/EditComponentPage.jsx";
import SearchEventsPage from "./pages/events/SearchEventsPage.jsx";
import ProfilePage from "./pages/user/profile/ProfilePage.jsx";
import FriendRequestsPage from "./pages/user/friendships/FriendRequestsPage.jsx";
import EventInvitesPage from "./pages/events/invitations/EventInvitesPage.jsx";
import EditProfilePage from "./pages/user/profile/EditProfilePage.jsx";

function App() {
      return (
          <>
            <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/explore" element={<ExplorePage />} />

                <Route path="/profile/:userId" element={<ProfilePage />} />
                <Route path="/profile/edit/:profileId" element={<EditProfilePage />} />

                <Route path="/auth/login" element={<LoginPage />} />
                <Route path="/auth/register" element={<RegisterPage />} />

                <Route path="/events" element={<MyEventsPage />} />
                <Route path="/events/:id" element={<ManageEventPage />} />
                <Route path="/events/create" element={<CreateEventPage />} />
                <Route path="/events/:id/edit" element={<EditEventPage />} />

                <Route path="/events/:id/components/create" element={<CreateComponentPage />} />
                <Route path="/events/:eventId/components/:componentId/edit" element={<EditComponentPage />} />

                <Route path="/events/search" element={<SearchEventsPage/>}/>
                <Route path="/events/invites" element={<EventInvitesPage/>}/>

                <Route path="/friends/requests" element={<FriendRequestsPage />} />
            </Routes>
          </>

  )
}

export default App