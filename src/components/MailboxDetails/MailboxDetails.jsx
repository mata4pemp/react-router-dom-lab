// src/components/MailboxDetails/MailboxDetails.jsx
import { useParams } from "react-router-dom";

//use params is a react router hook that extract route parameters from url, useParams() grabs the “variable parts” of your URL so your component knows which data it should show.
// able to get the dynamic values from the URL eg. xxx.com/123, able to get /123
export default function MailboxDetails({ mailboxes }) {
  const { mailboxId } = useParams();
  const selectedBox = mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  ); // Number(mailboxId) converts the string from URL to a number so i tmaches the mailbox ID

  return (
    <div>
      <h2>Mailbox #{selectedBox._id}</h2>
      <p>Boxholder: {selectedBox.boxOwner}</p>
      <p>Box Size: {selectedBox.boxSize}</p>
    </div>
  );
}
