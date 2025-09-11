// src/App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar/NavBar";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import MailboxForm from "./components/MailboxForm/MailboxForm";
import MailboxList from "./components/MailboxList/MailboxList";

const App = () => {
  //mailboxes state store array of objects with mailbox data
  const [mailboxes, setmailboxes] = useState([]);

  const addBox = (newBox) => {
    const boxWithId = {
      ...newBox,
      _id: mailboxes.length + 1, // increment the id by 1
    };
    setmailboxes([...mailboxes, newBox]);
  };

  return (
    <>
      {/* //Routes show what compoennt shows for given URL */}
      <Router>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <main>
                <h1>Mailbox List</h1>
                <MailboxList mailboxes={mailboxes} />
              </main>
            }
          />
          <Route
            path="/mailboxes"
            element={<MailboxList mailboxes={mailboxes} />}
          />
          <Route
            path="/new-mailbox"
            element={<MailboxForm addBox={addBox} />}
          />
          <Route
            path="/mailboxes/:mailboxId"
            element={<MailboxDetails mailboxes={mailboxes} />}
          />
        </Routes>
      </Router>
    </>
  );
};

export default App;
