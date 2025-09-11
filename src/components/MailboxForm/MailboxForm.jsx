import { useState } from "react";
import { useNavigate } from "react-router-dom";
// useNavigate is a tool that lets your app move the user to a different page automatically, without them having to click a link.

function MailboxForm({ addBox }) {
  const navigate = useNavigate();
  const [boxOwner, setBoxOwner] = useState("");
  const [boxSize, setboxSize] = useState("Small");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMailbox = { boxOwner, boxSize }; //create mailbox object from values types by user into the form, id is assigned on app level

    addBox(newMailbox); //add box adds +1 to the id of the new form entry
    navigate("/mailboxes"); //nav to the mailbox list component
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Enter a Boxholder:</label>
        <input
          type="text"
          placeholder="Boxholder name"
          value={boxOwner}
          onChange={(e) => setBoxOwner(e.target.value)}
          required
        />
        <label>Select a Box Size:</label>
        <select
          id="size"
          value={boxSize}
          onChange={(e) => setboxSize(e.target.value)}
        >
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default MailboxForm;
