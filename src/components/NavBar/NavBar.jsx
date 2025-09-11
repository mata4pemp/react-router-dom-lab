import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      {/* Link lets user click to different URL without reloading */}
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/mailboxes">Mailboxes</Link>
          </li>
          <li>
            <Link to="/new-mailbox">New Mailbox</Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
